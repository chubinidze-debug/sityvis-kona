import { LEVELS, DIFFICULTY_TIERS, HINT_PRICES, GEORGIAN_LETTERS } from './levels-data.js?v=6';
import { BONUS_QUESTIONS, BONUS_REWARD, MAX_DAILY_BONUSES } from './bonus-quiz-data.js?v=6';
import { TRANSLATIONS, KEY_TO_GEORGIAN } from './i18n.js?v=6';
import { soundFX } from './sound.js?v=6';
import {
  AVATARS,
  getCurrentUser,
  saveCurrentUser,
  registerUser,
  loginUser,
  loginAsGuest,
  logoutUser,
  getLeaderboard,
} from './auth.js?v=6';

const PREFS_KEY = 'sityvis_kona_prefs_v2';

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        lang: p.lang === 'en' ? 'en' : 'ka',
        theme: p.theme === 'light' ? 'light' : 'dark',
        sound: p.sound !== false,
      };
    }
  } catch {
    // Ignore storage issues
  }
  return { lang: 'ka', theme: 'dark', sound: true };
}

let prefs = loadPrefs();
let currentUser = getCurrentUser();
let activeLevelIdx = 0;
let currentSlots = [];
let lockedPositions = new Set();
let trayTiles = [];
let isLevelLockedAnim = false;
let selectedAvatar = AVATARS[0];
let deferredInstallPrompt = null;
let activeBonusQuestion = null;
let bonusAnswered = false;

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getBonusQuizState() {
  const today = getLocalDateStr();
  const bq = currentUser?.bonusQuiz;
  if (!bq || bq.date !== today) {
    return { date: today, earnedToday: 0, seenIds: bq?.seenIds || [] };
  }
  return {
    date: today,
    earnedToday: bq.earnedToday || 0,
    seenIds: bq.seenIds || [],
  };
}

function savePrefs() {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore quota errors
  }
}

function t(key, ...args) {
  const dict = TRANSLATIONS[prefs.lang] || TRANSLATIONS.ka;
  const val = dict[key];
  return typeof val === 'function' ? val(...args) : val;
}

function showToast(msg, duration = 2200) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add('fade-out');
    setTimeout(() => el.remove(), 220);
  }, duration);
}

// Seeded deterministic PRNG so each level's letter tray is consistent
function seededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function shuffleWithRng(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildTrayForLevel(level) {
  const targetChars = [...level.word];
  const targetSet = new Set(targetChars);
  const trayTotal = targetChars.length <= 6 ? 12 : 14;
  const rng = seededRng(level.id * 7919 + 1337);

  const uniqueDistractorPool = shuffleWithRng(
    [...GEORGIAN_LETTERS].filter((ch) => !targetSet.has(ch)),
    rng
  );
  const neededDistractors = Math.max(0, trayTotal - targetChars.length);
  const distractors = uniqueDistractorPool.slice(0, neededDistractors).map((char) => ({
    char,
    isDistractor: true,
  }));
  const answers = targetChars.map((char) => ({
    char,
    isDistractor: false,
  }));

  return shuffleWithRng([...answers, ...distractors], rng).map((item, idx) => ({
    id: idx,
    char: item.char,
    isDistractor: item.isDistractor,
    used: false,
    eliminated: false,
  }));
}

function getLevelHints(levelId) {
  if (!currentUser || !currentUser.levelHints) {
    return { firstLetter: false, removedDistractors: false, textClue: false };
  }
  const saved = currentUser.levelHints[levelId] || {};
  return {
    firstLetter: Boolean(saved.firstLetter),
    removedDistractors: Boolean(saved.removedDistractors),
    textClue: Boolean(saved.textClue),
  };
}

function applyRemovedDistractors() {
  const distractors = trayTiles.filter((tItem) => tItem.isDistractor && !tItem.eliminated);
  const toEliminate = distractors.slice(0, Math.min(5, distractors.length));
  let count = 0;

  for (const tile of toEliminate) {
    if (tile.used) {
      for (let i = 0; i < currentSlots.length; i++) {
        if (currentSlots[i] && currentSlots[i].trayId === tile.id) {
          currentSlots[i] = null;
        }
      }
      tile.used = false;
    }
    tile.eliminated = true;
    count += 1;
  }
  return count;
}

function renderClueBanner(level, hints) {
  const banner = document.getElementById('clue-banner');
  if (hints.textClue) {
    const clueText = prefs.lang === 'en' ? level.clueEn : level.clueKa;
    banner.textContent = `💡 ${clueText}`;
    banner.classList.remove('hidden');
  } else {
    banner.textContent = '';
    banner.classList.add('hidden');
  }
}

function startLevel(idx, { animatePhoto = false } = {}) {
  if (!currentUser) {
    currentUser = loginAsGuest(prefs.lang);
  }
  activeLevelIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
  const level = LEVELS[activeLevelIdx];
  const hints = getLevelHints(level.id);

  isLevelLockedAnim = false;
  trayTiles = buildTrayForLevel(level);
  currentSlots = Array(level.word.length).fill(null);
  lockedPositions = new Set();

  if (hints.firstLetter) {
    const firstChar = level.word[0];
    const match = trayTiles.find((tile) => !tile.used && !tile.eliminated && tile.char === firstChar);
    if (match) {
      match.used = true;
      currentSlots[0] = { char: firstChar, trayId: match.id };
      lockedPositions.add(0);
    }
  }

  if (hints.removedDistractors) {
    applyRemovedDistractors();
  }

  renderPhotos(level);
  preloadNextLevelPhotos(activeLevelIdx + 1);
  renderAll();
}

function preloadNextLevelPhotos(nextIdx) {
  if (nextIdx >= 0 && nextIdx < LEVELS.length) {
    const img1 = new Image();
    img1.src = LEVELS[nextIdx].photo1;
    const img2 = new Image();
    img2.src = LEVELS[nextIdx].photo2;
  }
}

function renderPhotos(level) {
  const img1 = document.getElementById('img-photo-1');
  const shimmer1 = document.getElementById('shimmer-1');
  shimmer1.classList.remove('hidden');
  img1.onload = () => shimmer1.classList.add('hidden');
  img1.onerror = () => shimmer1.classList.add('hidden');
  img1.src = level.photo1;
  if (img1.complete && img1.naturalWidth > 0) {
    shimmer1.classList.add('hidden');
  }

  const img2 = document.getElementById('img-photo-2');
  const shimmer2 = document.getElementById('shimmer-2');
  shimmer2.classList.remove('hidden');
  img2.onload = () => shimmer2.classList.add('hidden');
  img2.onerror = () => shimmer2.classList.add('hidden');
  img2.src = level.photo2;
  if (img2.complete && img2.naturalWidth > 0) {
    shimmer2.classList.add('hidden');
  }
}

function renderSlots() {
  const level = LEVELS[activeLevelIdx];
  const container = document.getElementById('answer-slots');
  const len = level.word.length;

  // Responsive slot sizing so 4-10 letters always fit inside 355px mobile width
  const maxW = Math.min(window.innerWidth - 28, 480);
  const gap = len >= 9 ? 4 : 6;
  const computedSize = Math.floor((maxW - gap * (len - 1)) / len);
  const slotSize = Math.max(30, Math.min(48, computedSize));
  container.style.setProperty('--slot-size', `${slotSize}px`);
  container.style.setProperty('--slot-gap', `${gap}px`);

  container.innerHTML = '';
  container.classList.remove('shake');

  for (let i = 0; i < len; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ans-slot';
    const slot = currentSlots[i];
    if (slot) {
      btn.textContent = slot.char;
      btn.classList.add('filled');
      if (lockedPositions.has(i)) {
        btn.classList.add('locked-hint');
        btn.disabled = true;
      }
    }
    btn.addEventListener('click', () => removeSlotLetter(i));
    container.appendChild(btn);
  }
}

function renderTray() {
  const trayEl = document.getElementById('letter-tray');
  const cols = trayTiles.length <= 12 ? 6 : 7;
  trayEl.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  trayEl.innerHTML = '';

  for (const tile of trayTiles) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tray-tile';
    btn.textContent = tile.char;
    if (tile.eliminated) {
      btn.classList.add('eliminated');
      btn.disabled = true;
    } else if (tile.used) {
      btn.classList.add('used');
      btn.disabled = true;
    }
    btn.addEventListener('click', () => pickTrayTile(tile.id));
    trayEl.appendChild(btn);
  }
}

function renderHud() {
  const level = LEVELS[activeLevelIdx];
  const tier = DIFFICULTY_TIERS[level.tier];
  const hints = getLevelHints(level.id);

  document.getElementById('hud-avatar').textContent = currentUser?.avatar || '🎭';
  document.getElementById('hud-username').textContent = currentUser?.displayName || 'სტუმარი';
  document.getElementById('hud-points').textContent = String(currentUser?.points ?? 0);
  document.getElementById('hud-level').textContent = t('levelProgress', level.id, LEVELS.length);

  const tierEl = document.getElementById('hud-tier');
  tierEl.textContent = prefs.lang === 'en' ? tier.en : tier.ka;
  tierEl.style.color = tier.color;
  tierEl.style.background = `${tier.color}26`;

  document.getElementById('hud-streak').textContent = `🔥 ${currentUser?.streak ?? 0}`;

  // Hint buttons
  const btnLetter = document.getElementById('btn-hint-letter');
  const costLetter = document.getElementById('badge-cost-letter');
  btnLetter.classList.toggle('used', Boolean(hints.firstLetter));
  btnLetter.disabled = Boolean(hints.firstLetter);
  costLetter.textContent = hints.firstLetter ? t('hintUsedBadge') : `${HINT_PRICES.firstLetter} ⭐`;

  const btnTrim = document.getElementById('btn-hint-trim');
  const costTrim = document.getElementById('badge-cost-trim');
  btnTrim.classList.toggle('used', Boolean(hints.removedDistractors));
  btnTrim.disabled = Boolean(hints.removedDistractors);
  costTrim.textContent = hints.removedDistractors ? t('hintUsedBadge') : `${HINT_PRICES.removeDistractors} ⭐`;

  const btnClue = document.getElementById('btn-hint-clue');
  const costClue = document.getElementById('badge-cost-clue');
  btnClue.classList.toggle('used', Boolean(hints.textClue));
  btnClue.disabled = Boolean(hints.textClue);
  costClue.textContent = hints.textClue ? t('hintUsedBadge') : `${HINT_PRICES.textClue} ⭐`;

  const bq = getBonusQuizState();
  const remainingBonus = Math.max(0, MAX_DAILY_BONUSES - bq.earnedToday);
  const bonusBtn = document.getElementById('btn-bonus-quiz');
  bonusBtn.classList.toggle('pulse-need', (currentUser?.points ?? 0) < 20 && remainingBonus > 0);
  bonusBtn.classList.toggle('exhausted', remainingBonus === 0);

  renderClueBanner(level, hints);
}

function applyPrefsAndTranslations() {
  document.documentElement.setAttribute('data-theme', prefs.theme);
  document.documentElement.setAttribute('lang', prefs.lang);
  document.getElementById('meta-theme-color').setAttribute(
    'content',
    prefs.theme === 'light' ? '#f1f5f9' : '#0b101b'
  );
  soundFX.setEnabled(prefs.sound);

  document.getElementById('toggle-theme').checked = prefs.theme === 'light';
  document.getElementById('toggle-sound').checked = prefs.sound;
  document.getElementById('btn-lang').textContent = prefs.lang.toUpperCase();

  document.getElementById('tag-photo-1').textContent = t('photo1Label');
  document.getElementById('tag-photo-2').textContent = t('photo2Label');
  document.getElementById('lbl-hint-letter').textContent = t('hintFirstLetter');
  document.getElementById('lbl-hint-trim').textContent = t('hintRemoveWrong');
  document.getElementById('lbl-hint-clue').textContent = t('hintTextClue');
  document.getElementById('lbl-clear').textContent = t('btnClear');
  document.getElementById('lbl-shuffle').textContent = t('btnShuffle');
  document.getElementById('lbl-skip').textContent = t('btnSkipLevel');

  // Auth modal strings
  document.getElementById('auth-title').textContent = t('authTitle');
  document.getElementById('auth-subtitle').textContent = t('authSubtitle');
  document.getElementById('tab-auth-login').textContent = t('tabLogin');
  document.getElementById('tab-auth-register').textContent = t('tabRegister');
  document.getElementById('lbl-login-user').textContent = t('lblUsername');
  document.getElementById('lbl-login-pass').textContent = t('lblPassword');
  document.getElementById('btn-login-submit').textContent = t('btnLoginSubmit');
  document.getElementById('lbl-reg-user').textContent = t('lblUsername');
  document.getElementById('reg-username').placeholder = t('phUsername');
  document.getElementById('lbl-reg-display').textContent = t('lblDisplayName');
  document.getElementById('reg-display').placeholder = t('phDisplayName');
  document.getElementById('lbl-reg-pass').textContent = t('lblPassword');
  document.getElementById('lbl-reg-avatar').textContent = t('lblAvatar');
  document.getElementById('btn-register-submit').textContent = t('btnRegisterSubmit');
  document.getElementById('btn-guest-play').textContent = t('btnGuestPlay');
  document.getElementById('btn-logout').textContent = t('accountLogout');
  document.getElementById('lbl-acc-bal').textContent = t('statBalance');
  document.getElementById('lbl-acc-solved').textContent = t('statSolved');
  document.getElementById('lbl-acc-streak').textContent = t('statBestStreak');

  // Records, Levels, Help, Settings, Install
  document.getElementById('records-title').textContent = t('recordsTitle');
  document.getElementById('lbl-rec-earned').textContent = t('statTotalEarned');
  document.getElementById('lbl-rec-solved').textContent = t('statSolved');
  document.getElementById('lbl-rec-streak').textContent = t('statBestStreak');
  document.getElementById('lbl-rec-nohint').textContent = t('statNoHint');
  document.getElementById('leaderboard-heading').textContent = t('leaderboardHeading');

  document.getElementById('levels-title').textContent = t('levelsTitle');
  document.getElementById('levels-subtitle').textContent = t('levelsSubtitle');

  document.getElementById('help-title').textContent = t('helpTitle');
  document.getElementById('help-intro').textContent = t('helpIntro');
  document.getElementById('help-item-1').textContent = t('helpItem1');
  document.getElementById('help-item-2').textContent = t('helpItem2');
  document.getElementById('help-item-3').textContent = t('helpItem3');

  document.getElementById('settings-title').textContent = t('settingsTitle');
  document.getElementById('set-lang-lbl').textContent = t('langLabel');
  document.getElementById('set-lang-desc').textContent = t('langDesc');
  document.getElementById('set-theme-lbl').textContent = t('themeLabel');
  document.getElementById('set-theme-desc').textContent = t('themeDesc');
  document.getElementById('set-sound-lbl').textContent = t('soundLabel');
  document.getElementById('set-sound-desc').textContent = t('soundDesc');

  document.getElementById('install-title').textContent = t('installTitle');
  document.getElementById('install-subtitle').textContent = t('installSubtitle');
  document.getElementById('lbl-install-native').textContent = t('installNativeBtn');
  document.getElementById('install-ios-title').textContent = t('installIosTitle');
  document.getElementById('install-ios-1').textContent = t('installIosStep1');
  document.getElementById('install-ios-2').textContent = t('installIosStep2');
  document.getElementById('install-ios-3').textContent = t('installIosStep3');
  document.getElementById('install-android-title').textContent = t('installAndroidTitle');
  document.getElementById('install-android-1').textContent = t('installAndroidStep1');
  document.getElementById('install-android-2').textContent = t('installAndroidStep2');
  document.getElementById('install-standalone-msg').textContent = t('installAlreadyStandalone');

  document.getElementById('lbl-victory-meaning').textContent = t('victoryMeaningLabel');
  document.getElementById('lbl-share-win').textContent = t('btnShareWin');
  document.getElementById('btn-next-level').textContent = t('btnNextLevel');

  document.getElementById('lbl-bonus-btn').textContent = t('btnBonusQuiz');
  document.getElementById('bonus-title').textContent = t('bonusTitle');
  document.getElementById('bonus-limit-title').textContent = t('bonusLimitTitle');
  document.getElementById('bonus-limit-desc').textContent = t('bonusLimitDesc');
  document.getElementById('btn-bonus-next').textContent = t('bonusNextBtn');
}

function renderAll() {
  applyPrefsAndTranslations();
  renderHud();
  renderSlots();
  renderTray();
}

function pickTrayTile(trayId) {
  if (isLevelLockedAnim) return;
  const tile = trayTiles.find((item) => item.id === trayId);
  if (!tile || tile.used || tile.eliminated) return;

  const emptyIdx = currentSlots.findIndex((s) => s === null);
  if (emptyIdx === -1) return;

  tile.used = true;
  currentSlots[emptyIdx] = { char: tile.char, trayId: tile.id };
  soundFX.playKey();
  renderSlots();
  renderTray();

  if (currentSlots.every((s) => s !== null)) {
    checkAnswer();
  }
}

function removeSlotLetter(slotIdx) {
  if (isLevelLockedAnim) return;
  if (lockedPositions.has(slotIdx)) return;
  const slot = currentSlots[slotIdx];
  if (!slot) return;

  const tile = trayTiles.find((item) => item.id === slot.trayId);
  if (tile) tile.used = false;
  currentSlots[slotIdx] = null;
  soundFX.playDelete();
  renderSlots();
  renderTray();
}

function clearUnlockedSlots() {
  if (isLevelLockedAnim) return;
  let removed = false;
  for (let i = 0; i < currentSlots.length; i++) {
    if (currentSlots[i] && !lockedPositions.has(i)) {
      const tile = trayTiles.find((item) => item.id === currentSlots[i].trayId);
      if (tile) tile.used = false;
      currentSlots[i] = null;
      removed = true;
    }
  }
  if (removed) {
    soundFX.playDelete();
    renderSlots();
    renderTray();
  }
}

function shuffleUnusedTray() {
  if (isLevelLockedAnim) return;
  const active = trayTiles.filter((tItem) => !tItem.used && !tItem.eliminated);
  for (let i = active.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [active[i], active[j]] = [active[j], active[i]];
  }
  let ptr = 0;
  trayTiles = trayTiles.map((item) => (item.used || item.eliminated ? item : active[ptr++]));
  soundFX.playKey();
  renderTray();
}

function checkAnswer() {
  const level = LEVELS[activeLevelIdx];
  const guess = currentSlots.map((s) => s?.char || '').join('');
  if (guess === level.word) {
    handleLevelWin(level);
    return;
  }

  // Wrong answer feedback
  soundFX.playError();
  const slotsEl = document.getElementById('answer-slots');
  slotsEl.classList.remove('shake');
  void slotsEl.offsetWidth;
  slotsEl.classList.add('shake');
  for (const child of slotsEl.children) {
    if (!child.classList.contains('locked-hint')) {
      child.classList.add('wrong-flash');
    }
  }
  showToast(t('wrongWordToast'), 1500);
}

function handleLevelWin(level) {
  isLevelLockedAnim = true;
  const tier = DIFFICULTY_TIERS[level.tier];
  const hints = getLevelHints(level.id);
  const alreadySolved = (currentUser.solvedIds || []).includes(level.id);
  const usedAnyHint = Boolean(
    hints.firstLetter || hints.removedDistractors || hints.textClue
  );

  let breakdown = [];
  let totalAdded = 0;

  if (!alreadySolved) {
    const baseReward = tier.baseReward;
    const noHintBonus = usedAnyHint ? 0 : 5;
    const streakBonus = Math.min(15, (currentUser.streak || 0) * 2);
    const nextSolvedCount = (currentUser.solvedIds?.length || 0) + 1;
    const milestoneBonus = nextSolvedCount % 5 === 0 ? 25 : 0;

    totalAdded = baseReward + noHintBonus + streakBonus + milestoneBonus;
    breakdown.push({ label: t('rewardBase'), value: `+${baseReward} ⭐` });
    if (noHintBonus > 0) breakdown.push({ label: t('rewardNoHint'), value: `+${noHintBonus} ⭐` });
    if (streakBonus > 0) breakdown.push({ label: t('rewardStreak'), value: `+${streakBonus} ⭐` });
    if (milestoneBonus > 0) breakdown.push({ label: t('rewardMilestone'), value: `+${milestoneBonus} ⭐` });
    breakdown.push({ label: t('rewardTotal'), value: `+${totalAdded} ⭐`, isTotal: true });

    currentUser = saveCurrentUser((u) => {
      u.points = (u.points || 0) + totalAdded;
      u.totalEarned = (u.totalEarned || 0) + totalAdded;
      u.solvedIds = Array.from(new Set([...(u.solvedIds || []), level.id]));
      u.streak = (u.streak || 0) + 1;
      u.bestStreak = Math.max(u.bestStreak || 0, u.streak);
      if (!usedAnyHint) u.noHintWins = (u.noHintWins || 0) + 1;
      if (activeLevelIdx >= (u.currentLevelIdx || 0) && activeLevelIdx + 1 < LEVELS.length) {
        u.currentLevelIdx = activeLevelIdx + 1;
      }
      return u;
    });

    if (milestoneBonus > 0) {
      soundFX.playMilestone();
    } else {
      soundFX.playWin();
    }
  } else {
    breakdown.push({ label: t('rewardAlreadySolved'), value: '0 ⭐', isTotal: true });
    soundFX.playWin();
  }

  const slotsEl = document.getElementById('answer-slots');
  Array.from(slotsEl.children).forEach((el, idx) => {
    setTimeout(() => el.classList.add('win-bounce'), idx * 55);
  });

  launchConfetti();
  renderHud();

  setTimeout(() => {
    showVictoryModal(level, alreadySolved, breakdown);
  }, 650);
}

function showVictoryModal(level, alreadySolved, breakdown) {
  const isFinalLevel = activeLevelIdx === LEVELS.length - 1;
  document.getElementById('victory-title').textContent = isFinalLevel
    ? t('allLevelsDoneTitle')
    : alreadySolved
      ? t('victoryReplayTitle')
      : t('victoryTitle');

  document.getElementById('victory-word').textContent = level.word;
  document.getElementById('victory-en').textContent = level.en;

  const listEl = document.getElementById('reward-breakdown');
  listEl.innerHTML = '';
  for (const row of breakdown) {
    const div = document.createElement('div');
    div.className = `reward-row${row.isTotal ? ' total' : ''}`;
    const l = document.createElement('span');
    l.textContent = row.label;
    const v = document.createElement('strong');
    v.textContent = row.value;
    div.appendChild(l);
    div.appendChild(v);
    listEl.appendChild(div);
  }

  const nextBtn = document.getElementById('btn-next-level');
  nextBtn.classList.toggle('hidden', isFinalLevel);
  openModal('victory');
}

function buyFirstLetterHint() {
  if (isLevelLockedAnim) return;
  const level = LEVELS[activeLevelIdx];
  const hints = getLevelHints(level.id);
  if (hints.firstLetter) {
    showToast(t('hintAlreadyUsed'));
    return;
  }
  const price = HINT_PRICES.firstLetter;
  if ((currentUser?.points || 0) < price) {
    soundFX.playError();
    showToast(t('notEnoughPoints', price));
    return;
  }

  currentUser = saveCurrentUser((u) => {
    u.points -= price;
    u.hintsUsed = (u.hintsUsed || 0) + 1;
    u.levelHints = u.levelHints || {};
    u.levelHints[level.id] = { ...(u.levelHints[level.id] || {}), firstLetter: true };
    return u;
  });

  // Free slot 0 if it holds a user-placed tile
  if (currentSlots[0]) {
    const prevTile = trayTiles.find((item) => item.id === currentSlots[0].trayId);
    if (prevTile) prevTile.used = false;
    currentSlots[0] = null;
  }

  const firstChar = level.word[0];
  let match = trayTiles.find((item) => !item.used && item.char === firstChar);
  if (!match) {
    // If all matching tiles were placed in wrong later slots, reclaim one
    const laterIdx = currentSlots.findIndex((s, i) => i > 0 && s && s.char === firstChar);
    if (laterIdx !== -1) {
      match = trayTiles.find((item) => item.id === currentSlots[laterIdx].trayId);
      currentSlots[laterIdx] = null;
      if (match) match.used = false;
    }
  }
  if (match) {
    match.used = true;
    currentSlots[0] = { char: firstChar, trayId: match.id };
    lockedPositions.add(0);
  }

  soundFX.playHintBuy();
  showToast(t('boughtFirstLetter', firstChar));
  renderAll();

  if (currentSlots.every((s) => s !== null)) {
    checkAnswer();
  }
}

function buyRemoveDistractorsHint() {
  if (isLevelLockedAnim) return;
  const level = LEVELS[activeLevelIdx];
  const hints = getLevelHints(level.id);
  if (hints.removedDistractors) {
    showToast(t('hintAlreadyUsed'));
    return;
  }
  const price = HINT_PRICES.removeDistractors;
  if ((currentUser?.points || 0) < price) {
    soundFX.playError();
    showToast(t('notEnoughPoints', price));
    return;
  }

  currentUser = saveCurrentUser((u) => {
    u.points -= price;
    u.hintsUsed = (u.hintsUsed || 0) + 1;
    u.levelHints = u.levelHints || {};
    u.levelHints[level.id] = { ...(u.levelHints[level.id] || {}), removedDistractors: true };
    return u;
  });

  const removedCount = applyRemovedDistractors();
  soundFX.playHintBuy();
  showToast(t('boughtRemoveWrong', removedCount));
  renderAll();
}

function buyTextClueHint() {
  if (isLevelLockedAnim) return;
  const level = LEVELS[activeLevelIdx];
  const hints = getLevelHints(level.id);
  if (hints.textClue) {
    showToast(t('hintAlreadyUsed'));
    return;
  }
  const price = HINT_PRICES.textClue;
  if ((currentUser?.points || 0) < price) {
    soundFX.playError();
    showToast(t('notEnoughPoints', price));
    return;
  }

  currentUser = saveCurrentUser((u) => {
    u.points -= price;
    u.hintsUsed = (u.hintsUsed || 0) + 1;
    u.levelHints = u.levelHints || {};
    u.levelHints[level.id] = { ...(u.levelHints[level.id] || {}), textClue: true };
    return u;
  });

  soundFX.playHintBuy();
  showToast(t('boughtTextClue'));
  renderHud();
}

// Modals
const backdropEl = document.getElementById('modal-backdrop');

function openModal(name) {
  const names = ['auth', 'victory', 'records', 'levels', 'zoom', 'help', 'settings', 'bonus', 'install'];
  for (const m of names) {
    document.getElementById(`modal-${m}`).classList.toggle('hidden', m !== name);
  }
  if (name === 'auth') renderAuthModal();
  if (name === 'records') renderRecordsModal();
  if (name === 'levels') renderLevelsModal();
  if (name === 'bonus') renderBonusModal();
  if (name === 'install') updateInstallModal();
  backdropEl.classList.remove('hidden');
}

function renderBonusModal() {
  const bq = getBonusQuizState();
  const remaining = Math.max(0, MAX_DAILY_BONUSES - bq.earnedToday);
  document.getElementById('bonus-subtitle').textContent = t('bonusSubtitle', remaining, MAX_DAILY_BONUSES);

  const limitView = document.getElementById('bonus-limit-view');
  const quizView = document.getElementById('bonus-quiz-view');

  if (remaining <= 0) {
    limitView.classList.remove('hidden');
    quizView.classList.add('hidden');
    return;
  }

  limitView.classList.add('hidden');
  quizView.classList.remove('hidden');
  loadNextBonusQuestion();
}

function loadNextBonusQuestion() {
  const bq = getBonusQuizState();
  const seen = new Set(bq.seenIds || []);
  let pool = BONUS_QUESTIONS.filter((q) => !seen.has(q.id));
  if (pool.length === 0) {
    // Reset seen pool if user answered all 36 questions
    pool = BONUS_QUESTIONS;
    currentUser = saveCurrentUser((u) => {
      u.bonusQuiz = { ...getBonusQuizState(), seenIds: [] };
      return u;
    });
  }
  activeBonusQuestion = pool[Math.floor(Math.random() * pool.length)];
  bonusAnswered = false;

  document.getElementById('bonus-question').textContent =
    prefs.lang === 'en' ? activeBonusQuestion.qEn : activeBonusQuestion.qKa;

  const optsEl = document.getElementById('bonus-options');
  optsEl.innerHTML = '';
  const opts = prefs.lang === 'en' ? activeBonusQuestion.optionsEn : activeBonusQuestion.optionsKa;

  opts.forEach((label, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bonus-opt';
    btn.textContent = label;
    btn.addEventListener('click', () => handleBonusAnswer(idx));
    optsEl.appendChild(btn);
  });

  const fb = document.getElementById('bonus-feedback');
  fb.className = 'bonus-feedback hidden';
  fb.textContent = '';
  document.getElementById('btn-bonus-next').classList.add('hidden');
}

function handleBonusAnswer(chosenIdx) {
  if (bonusAnswered || !activeBonusQuestion) return;
  bonusAnswered = true;

  const isCorrect = chosenIdx === activeBonusQuestion.correctIdx;
  const optsEl = document.getElementById('bonus-options');
  Array.from(optsEl.children).forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === activeBonusQuestion.correctIdx) btn.classList.add('correct');
    else if (idx === chosenIdx && !isCorrect) btn.classList.add('wrong');
  });

  const bq = getBonusQuizState();
  const nextSeen = Array.from(new Set([...(bq.seenIds || []), activeBonusQuestion.id]));

  const fb = document.getElementById('bonus-feedback');
  if (isCorrect) {
    currentUser = saveCurrentUser((u) => {
      u.points = (u.points || 0) + BONUS_REWARD;
      u.totalEarned = (u.totalEarned || 0) + BONUS_REWARD;
      u.bonusQuiz = {
        date: bq.date,
        earnedToday: Math.min(MAX_DAILY_BONUSES, bq.earnedToday + 1),
        seenIds: nextSeen,
      };
      return u;
    });
    soundFX.playHintBuy();
    fb.textContent = t('bonusCorrect');
    fb.className = 'bonus-feedback ok';
    showToast(t('bonusCorrect'));
    renderHud();
  } else {
    currentUser = saveCurrentUser((u) => {
      u.bonusQuiz = {
        date: bq.date,
        earnedToday: bq.earnedToday,
        seenIds: nextSeen,
      };
      return u;
    });
    soundFX.playError();
    const opts = prefs.lang === 'en' ? activeBonusQuestion.optionsEn : activeBonusQuestion.optionsKa;
    fb.textContent = t('bonusWrong', opts[activeBonusQuestion.correctIdx]);
    fb.className = 'bonus-feedback err';
  }

  const updatedRemaining = Math.max(0, MAX_DAILY_BONUSES - getBonusQuizState().earnedToday);
  document.getElementById('bonus-subtitle').textContent = t(
    'bonusSubtitle',
    updatedRemaining,
    MAX_DAILY_BONUSES
  );

  const nextBtn = document.getElementById('btn-bonus-next');
  if (updatedRemaining > 0) {
    nextBtn.classList.remove('hidden');
  } else {
    nextBtn.classList.add('hidden');
  }
}

function closeModals() {
  backdropEl.classList.add('hidden');
}

function openZoomModal(src, title) {
  if (!src) return;
  document.getElementById('zoom-title').textContent = title;
  document.getElementById('zoom-img').src = src;
  openModal('zoom');
}

function renderAuthModal() {
  const errEl = document.getElementById('auth-error');
  errEl.classList.add('hidden');

  const profileView = document.getElementById('auth-profile-view');
  const formsView = document.getElementById('auth-forms-view');

  if (currentUser && !currentUser.isGuest) {
    profileView.classList.remove('hidden');
    formsView.classList.add('hidden');
    document.getElementById('acc-avatar').textContent = currentUser.avatar;
    document.getElementById('acc-display').textContent = currentUser.displayName;
    document.getElementById('acc-username').textContent = `@${currentUser.username}`;
    document.getElementById('acc-points').textContent = String(currentUser.points || 0);
    document.getElementById('acc-solved').textContent = String((currentUser.solvedIds || []).length);
    document.getElementById('acc-streak').textContent = String(currentUser.bestStreak || 0);
  } else {
    profileView.classList.add('hidden');
    formsView.classList.remove('hidden');
    renderAvatarPicker();
  }
}

function renderAvatarPicker() {
  const el = document.getElementById('avatar-picker');
  el.innerHTML = '';
  for (const av of AVATARS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `avatar-opt${av === selectedAvatar ? ' selected' : ''}`;
    btn.textContent = av;
    btn.addEventListener('click', () => {
      selectedAvatar = av;
      renderAvatarPicker();
    });
    el.appendChild(btn);
  }
}

function renderRecordsModal() {
  document.getElementById('rec-total-earned').textContent = String(currentUser?.totalEarned || 0);
  document.getElementById('rec-solved').textContent = `${(currentUser?.solvedIds || []).length}/${LEVELS.length}`;
  document.getElementById('rec-streak').textContent = String(currentUser?.bestStreak || 0);
  document.getElementById('rec-nohint').textContent = String(currentUser?.noHintWins || 0);

  const listEl = document.getElementById('leaderboard-list');
  listEl.innerHTML = '';
  const rows = getLeaderboard();

  rows.forEach((p, idx) => {
    const row = document.createElement('div');
    row.className = `lb-row${p.isCurrent ? ' me' : ''}`;

    const left = document.createElement('div');
    left.className = 'lb-left';

    const rank = document.createElement('span');
    rank.className = 'lb-rank';
    rank.textContent = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : String(idx + 1);

    const av = document.createElement('span');
    av.textContent = p.avatar;

    const name = document.createElement('span');
    name.className = 'lb-name';
    name.textContent = p.displayName;

    left.appendChild(rank);
    left.appendChild(av);
    left.appendChild(name);

    if (p.isCurrent) {
      const badge = document.createElement('span');
      badge.className = 'lb-you';
      badge.textContent = t('youBadge');
      left.appendChild(badge);
    }

    const right = document.createElement('div');
    right.className = 'lb-right';

    const lvl = document.createElement('span');
    lvl.className = 'lb-lvl';
    lvl.textContent = `${p.solvedCount}/${LEVELS.length}`;

    const pts = document.createElement('span');
    pts.textContent = `${p.totalEarned} ⭐`;

    right.appendChild(lvl);
    right.appendChild(pts);

    row.appendChild(left);
    row.appendChild(right);
    listEl.appendChild(row);
  });
}

function renderLevelsModal() {
  const mapEl = document.getElementById('levels-map');
  mapEl.innerHTML = '';
  const solvedSet = new Set(currentUser?.solvedIds || []);
  const frontierIdx = currentUser?.currentLevelIdx || 0;

  for (const tierKey of ['beginner', 'intermediate', 'hard', 'master']) {
    const tier = DIFFICULTY_TIERS[tierKey];
    const tierLevels = LEVELS.filter((l) => l.tier === tierKey);

    const sec = document.createElement('div');
    const hdr = document.createElement('div');
    hdr.className = 'tier-section-title';
    hdr.style.color = tier.color;
    const titleSpan = document.createElement('span');
    titleSpan.textContent = `${prefs.lang === 'en' ? tier.en : tier.ka} (+${tier.baseReward} ⭐)`;
    const countSpan = document.createElement('span');
    const solvedInTier = tierLevels.filter((l) => solvedSet.has(l.id)).length;
    countSpan.textContent = `${solvedInTier}/${tierLevels.length}`;
    hdr.appendChild(titleSpan);
    hdr.appendChild(countSpan);
    sec.appendChild(hdr);

    const grid = document.createElement('div');
    grid.className = 'tier-grid';

    for (const lvl of tierLevels) {
      const idx = lvl.id - 1;
      const isSolved = solvedSet.has(lvl.id);
      const isUnlocked = isSolved || idx <= frontierIdx;
      const isCurrent = idx === activeLevelIdx;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lvl-node';
      if (isCurrent) btn.classList.add('current');
      else if (isSolved) btn.classList.add('solved');
      else if (!isUnlocked) btn.classList.add('locked');

      btn.textContent = isUnlocked ? (isSolved ? `${lvl.id}✓` : String(lvl.id)) : `🔒${lvl.id}`;
      btn.addEventListener('click', () => {
        if (!isUnlocked) {
          soundFX.playError();
          showToast(t('levelLockedToast'));
          return;
        }
        closeModals();
        startLevel(idx);
      });
      grid.appendChild(btn);
    }

    sec.appendChild(grid);
    mapEl.appendChild(sec);
  }
}

function updateInstallModal() {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  document.getElementById('install-standalone-msg').classList.toggle('hidden', !isStandalone);
  document.getElementById('btn-install-native').classList.toggle('hidden', !deferredInstallPrompt || isStandalone);
}

// Confetti
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#10b981', '#fbbf24', '#38bdf8', '#f43f5e', '#ffffff'];
  const particles = Array.from({ length: 70 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 140,
    y: canvas.height * 0.45,
    vx: (Math.random() - 0.5) * 11,
    vy: -Math.random() * 11 - 3,
    size: Math.random() * 6 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.25,
    alpha: 1,
  }));

  let frame = 0;
  function tick() {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.36;
      p.rot += p.vrot;
      p.alpha = Math.max(0, 1 - frame / 90);
      if (p.alpha <= 0) continue;
      alive = true;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    }
    if (alive && frame < 95) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(tick);
}

function wireEvents() {
  document.getElementById('btn-profile').addEventListener('click', () => openModal('auth'));
  document.getElementById('btn-points-info').addEventListener('click', () => openModal('records'));
  document.getElementById('btn-records').addEventListener('click', () => openModal('records'));
  document.getElementById('btn-levels').addEventListener('click', () => openModal('levels'));
  document.getElementById('btn-open-levels').addEventListener('click', () => openModal('levels'));
  document.getElementById('btn-settings').addEventListener('click', () => openModal('settings'));
  document.getElementById('btn-help').addEventListener('click', () => openModal('help'));
  document.getElementById('btn-bonus-quiz').addEventListener('click', () => openModal('bonus'));
  document.getElementById('btn-bonus-next').addEventListener('click', () => renderBonusModal());
  document.getElementById('btn-install').addEventListener('click', () => openModal('install'));

  const toggleLanguage = () => {
    prefs.lang = prefs.lang === 'ka' ? 'en' : 'ka';
    savePrefs();
    renderAll();
  };
  document.getElementById('btn-lang').addEventListener('click', toggleLanguage);
  document.getElementById('btn-settings-lang').addEventListener('click', toggleLanguage);

  document.getElementById('toggle-theme').addEventListener('change', (e) => {
    prefs.theme = e.target.checked ? 'light' : 'dark';
    savePrefs();
    applyPrefsAndTranslations();
  });

  document.getElementById('toggle-sound').addEventListener('change', (e) => {
    prefs.sound = e.target.checked;
    savePrefs();
    applyPrefsAndTranslations();
  });

  // Photos
  document.getElementById('photo-card-1').addEventListener('click', () => {
    openZoomModal(LEVELS[activeLevelIdx].photo1, t('photo1Label'));
  });
  document.getElementById('photo-card-2').addEventListener('click', () => {
    openZoomModal(LEVELS[activeLevelIdx].photo2, t('photo2Label'));
  });

  // Hints & Tray Controls
  document.getElementById('btn-hint-letter').addEventListener('click', buyFirstLetterHint);
  document.getElementById('btn-hint-trim').addEventListener('click', buyRemoveDistractorsHint);
  document.getElementById('btn-hint-clue').addEventListener('click', buyTextClueHint);
  document.getElementById('btn-clear').addEventListener('click', clearUnlockedSlots);
  document.getElementById('btn-shuffle').addEventListener('click', shuffleUnusedTray);

  // Victory buttons
  document.getElementById('btn-next-level').addEventListener('click', () => {
    closeModals();
    startLevel(Math.min(LEVELS.length - 1, activeLevelIdx + 1));
  });

  document.getElementById('btn-share-win').addEventListener('click', async () => {
    const level = LEVELS[activeLevelIdx];
    const text = t('shareWinText', level.id, level.word, currentUser?.totalEarned || 0);
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore
    }
    showToast(t('toastCopied'));
  });

  // Auth tabs & forms
  const tabLogin = document.getElementById('tab-auth-login');
  const tabReg = document.getElementById('tab-auth-register');
  const formLogin = document.getElementById('form-login');
  const formReg = document.getElementById('form-register');
  const errEl = document.getElementById('auth-error');

  tabLogin.addEventListener('click', () => {
    tabLogin.classList.add('active');
    tabReg.classList.remove('active');
    formLogin.classList.remove('hidden');
    formReg.classList.add('hidden');
    errEl.classList.add('hidden');
  });

  tabReg.addEventListener('click', () => {
    tabReg.classList.add('active');
    tabLogin.classList.remove('active');
    formReg.classList.remove('hidden');
    formLogin.classList.add('hidden');
    errEl.classList.add('hidden');
  });

  formLogin.addEventListener('submit', async (e) => {
    e.preventDefault();
    errEl.classList.add('hidden');
    const res = await loginUser({
      username: document.getElementById('login-username').value,
      password: document.getElementById('login-password').value,
    });
    if (!res.ok) {
      errEl.textContent = t(res.error);
      errEl.classList.remove('hidden');
      soundFX.playError();
      return;
    }
    currentUser = res.user;
    closeModals();
    showToast(t('welcomeUser', currentUser.displayName));
    startLevel(currentUser.currentLevelIdx || 0);
  });

  formReg.addEventListener('submit', async (e) => {
    e.preventDefault();
    errEl.classList.add('hidden');
    const res = await registerUser({
      username: document.getElementById('reg-username').value,
      displayName: document.getElementById('reg-display').value,
      avatar: selectedAvatar,
      password: document.getElementById('reg-password').value,
    });
    if (!res.ok) {
      errEl.textContent = t(res.error);
      errEl.classList.remove('hidden');
      soundFX.playError();
      return;
    }
    currentUser = res.user;
    closeModals();
    soundFX.playWin();
    showToast(t('welcomeUser', currentUser.displayName));
    startLevel(0);
  });

  document.getElementById('btn-guest-play').addEventListener('click', () => {
    currentUser = loginAsGuest(prefs.lang);
    closeModals();
    startLevel(currentUser.currentLevelIdx || 0);
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    logoutUser();
    currentUser = null;
    renderAuthModal();
    // Switch forms back to login tab
    tabLogin.click();
  });

  // Modal close
  backdropEl.addEventListener('click', (e) => {
    if (e.target === backdropEl || e.target.closest('[data-close]')) {
      closeModals();
    }
  });

  // Physical Keyboard support (Georgian + QWERTY mapping)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdropEl.classList.contains('hidden')) {
      closeModals();
      return;
    }
    if (!backdropEl.classList.contains('hidden')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      for (let i = currentSlots.length - 1; i >= 0; i--) {
        if (currentSlots[i] && !lockedPositions.has(i)) {
          removeSlotLetter(i);
          break;
        }
      }
      return;
    }

    let ch = null;
    if (/^[ა-ჰ]$/.test(e.key)) ch = e.key;
    else if (KEY_TO_GEORGIAN[e.key]) ch = KEY_TO_GEORGIAN[e.key];
    else if (KEY_TO_GEORGIAN[e.key.toLowerCase()]) ch = KEY_TO_GEORGIAN[e.key.toLowerCase()];

    if (ch) {
      const tile = trayTiles.find((item) => !item.used && !item.eliminated && item.char === ch);
      if (tile) pickTrayTile(tile.id);
    }
  });

  window.addEventListener('resize', () => {
    renderSlots();
  });

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallModal();
  });

  document.getElementById('btn-install-native').addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    updateInstallModal();
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js?v=6')
        .then((reg) => reg.update().catch(() => {}))
        .catch(() => {});
    });
  }
}

// Initialize app
wireEvents();
registerServiceWorker();

if (!currentUser) {
  currentUser = loginAsGuest(prefs.lang);
  startLevel(currentUser.currentLevelIdx || 0);
  openModal('auth');
} else {
  startLevel(currentUser.currentLevelIdx || 0);
}
