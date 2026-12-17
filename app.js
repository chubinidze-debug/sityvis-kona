import { LEVELS, DIFFICULTY_TIERS, HINT_PRICES, GEORGIAN_LETTERS } from './levels-data.js?v=18';
import { THEMATIC_PACKS, ALL_PACK_LEVELS } from './packs-data.js?v=18';
import { EXTRA_PHOTO_LEVELS } from './extra-photos-data.js?v=18';
import { SPORTS_CHALLENGES, SPORT_HINT_PRICE } from './sports-data.js?v=18';
import {
  DUEL_TOPICS,
  DUEL_COUNTS,
  GEORGIA_CULTURE_QUESTIONS,
  GENERAL_KNOWLEDGE_QUESTIONS,
  MOVIES_SERIES_QUESTIONS,
  // [TEMP_TURKISH_START]
  TURKISH_SERIES_QUESTIONS,
  // [TEMP_TURKISH_END]
  buildDuelDeck,
} from './duel-data.js?v=18';
import {
  createDuelRoom,
  joinDuelRoom,
  fetchDuelRoom,
  setDuelReady,
  updateDuelProgress,
  rematchDuelRoom,
  generateRoomCode,
  getDuelPlayerId,
} from './live-duel.js?v=18';
import {
  getUserRank,
  getNextRank,
  getLeague,
  SHOP_THEMES,
  SHOP_AVATARS,
  ACHIEVEMENTS,
  evaluateNewAchievements,
} from './progression.js?v=18';
import { BONUS_QUESTIONS, BONUS_REWARD, MAX_DAILY_BONUSES } from './bonus-quiz-data.js?v=18';
import { syncScoreToOnline, fetchGlobalLeaderboard } from './online-leaderboard.js?v=18';
import { TRANSLATIONS, KEY_TO_GEORGIAN } from './i18n.js?v=18';
import { soundFX } from './sound.js?v=18';
import {
  AVATARS,
  getCurrentUser,
  saveCurrentUser,
  registerUser,
  loginUser,
  loginAsGuest,
  logoutUser,
  getLeaderboard,
  getLocalAccounts,
  resetLocalPassword,
  totalSolvedCount,
  syncAccountToCloud,
  recordSeenQuizIds,
} from './auth.js?v=18';

const PREFS_KEY = 'sityvis_kona_prefs_v2';
const ALL_LEVELS = [...LEVELS, ...ALL_PACK_LEVELS, ...EXTRA_PHOTO_LEVELS];
const DUEL_COUNT = 5;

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

let isSupraPaused = false;

// Screen & Game Mode State
let activeScreen = 'auth'; // 'auth' | 'home' | 'game' | 'sports' | 'duel'
let gameMode = 'campaign'; // 'campaign' | 'pack' | 'daily' | 'blitz' | 'challenge'
let activeLevel = LEVELS[0];
let activeLevelIdx = 0;
let activePack = null;
let activePackIdx = 0;

let sportsState = {
  idx: 0,
  order: [],
  splitPicks: [null, null, null],
  hintUsed: false,
  answered: false,
  wrongOptIds: new Set(),
};
let sportsSession = { ok: 0, wrong: 0 };
let sportsAutoNextTimer = null;

let pendingDuelRoomCode = '';
let liveDuel = {
  topic: 'mixed',
  count: 10,
  solo: false,
  roomCode: '',
  roundNum: 1,
  usedRoomIds: [],
  seed: 0,
  playerId: '',
  isHost: false,
  room: null,
  view: 'setup', // 'setup' | 'lobby' | 'play' | 'finish'
  deck: [],
  idx: 0,
  score: 0,
  correct: 0,
  splitPicks: [null, null, null],
  answered: false,
  wrongOptIds: new Set(),
  qTimeLeft: 20,
  matchStartMs: 0,
  qTimerId: null,
  pollTimerId: null,
  autoTimerId: null,
  countdownStarted: false,
  rewardGranted: false,
};

let currentSlots = [];
let lockedPositions = new Set();
let trayTiles = [];
let isLevelLockedAnim = false;
let selectedAvatar = AVATARS[0];
let deferredInstallPrompt = null;
let activeLbTab = 'global';

function triggerOnlineSync() {
  if (!currentUser || currentUser.isGuest) return Promise.resolve({ ok: false });
  syncAccountToCloud(currentUser);
  return syncScoreToOnline(currentUser, totalSolvedCount(currentUser));
}

// Bonus Quiz state
let activeBonusQuestion = null;
let bonusAnswered = false;

// Blitz & Duel Timer state
let blitzState = {
  timerId: null,
  timeLeft: 60,
  solved: 0,
  earned: 0,
  queue: [],
  queueIdx: 0,
};

let duelState = {
  timerId: null,
  elapsedSec: 0,
  seed: 0,
  levels: [],
  idx: 0,
  solved: 0,
  incoming: null, // { seed, from, solved, time }
  shareUrl: '',
};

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

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayStr(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return getLocalDateStr(new Date(y, m - 1, d - 1));
}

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

function getDailyLevelForDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const days = Math.floor((Date.UTC(y, m - 1, d) - Date.UTC(2026, 0, 1)) / 86400000);
  const order = shuffleWithRng(
    ALL_LEVELS.map((_, i) => i),
    seededRng(20261217)
  );
  const idx = order[((days % order.length) + order.length) % order.length];
  return ALL_LEVELS[idx];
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

function stopActiveTimers() {
  if (blitzState.timerId) {
    clearInterval(blitzState.timerId);
    blitzState.timerId = null;
  }
  if (duelState.timerId) {
    clearInterval(duelState.timerId);
    duelState.timerId = null;
  }
}

function buildTrayForLevel(level, seedExtra = 0) {
  const targetChars = [...level.word];
  const targetSet = new Set(targetChars);
  const trayTotal = targetChars.length <= 6 ? 12 : 14;
  const rng = seededRng(level.id * 7919 + 1337 + seedExtra);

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
  if (gameMode === 'blitz' || gameMode === 'challenge') {
    return { firstLetter: false, removedDistractors: false, textClue: false };
  }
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

function loadBoardForLevel(level, seedExtra = 0) {
  activeLevel = level;
  const hints = getLevelHints(level.id);

  isLevelLockedAnim = false;
  trayTiles = buildTrayForLevel(level, seedExtra);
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
  renderAll();
}

function startCampaignLevel(idx) {
  stopActiveTimers();
  gameMode = 'campaign';
  if (!currentUser) currentUser = loginAsGuest(prefs.lang);
  activeLevelIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
  const lvl = LEVELS[activeLevelIdx];
  showScreen('game');
  loadBoardForLevel(lvl);
  preloadNextPhotos(LEVELS[activeLevelIdx + 1]);
}

function startPackLevel(packId, levelIdxInPack) {
  stopActiveTimers();
  const pack = THEMATIC_PACKS.find((p) => p.id === packId);
  if (!pack) return;
  gameMode = 'pack';
  activePack = pack;
  activePackIdx = Math.max(0, Math.min(pack.levels.length - 1, levelIdxInPack));
  const lvl = pack.levels[activePackIdx];
  showScreen('game');
  loadBoardForLevel(lvl);
  preloadNextPhotos(pack.levels[activePackIdx + 1]);
}

function startDailyChallenge() {
  stopActiveTimers();
  gameMode = 'daily';
  const today = getLocalDateStr();
  const lvl = getDailyLevelForDate(today);
  showScreen('game');
  loadBoardForLevel(lvl, 999);
}

function buildUnseenBlitzQueue() {
  const rng = seededRng(Date.now());
  const seenSet = new Set(currentUser?.seenBlitzIds || []);
  const unseen = ALL_LEVELS.filter((l) => !seenSet.has(l.id));
  if (unseen.length === 0) {
    currentUser = saveCurrentUser((u) => {
      u.seenBlitzIds = [];
      return u;
    });
    return shuffleWithRng(ALL_LEVELS, rng);
  }
  const seen = ALL_LEVELS.filter((l) => seenSet.has(l.id));
  return [...shuffleWithRng(unseen, rng), ...shuffleWithRng(seen, rng)];
}

function markBlitzWordSeen(levelId) {
  if (!levelId) return;
  currentUser = saveCurrentUser((u) => {
    const set = new Set(u.seenBlitzIds || []);
    set.add(levelId);
    if (set.size >= ALL_LEVELS.length) {
      u.seenBlitzIds = [levelId];
    } else {
      u.seenBlitzIds = Array.from(set);
    }
    return u;
  });
}

function startBlitzMode() {
  stopActiveTimers();
  gameMode = 'blitz';
  const queue = buildUnseenBlitzQueue();
  blitzState = {
    timerId: null,
    timeLeft: 60,
    solved: 0,
    earned: 0,
    queue,
    queueIdx: 0,
  };
  showScreen('game');
  markBlitzWordSeen(blitzState.queue[0]?.id);
  loadBoardForLevel(blitzState.queue[0], Date.now() & 0xffff);
  preloadNextPhotos(blitzState.queue[1]);

  blitzState.timerId = setInterval(() => {
    if (gameMode !== 'blitz') {
      stopActiveTimers();
      return;
    }
    if (isSupraPaused) return;
    blitzState.timeLeft -= 1;
    if (blitzState.timeLeft <= 0) {
      blitzState.timeLeft = 0;
      finishBlitzMode();
      return;
    }
    renderHud();
  }, 1000);
}

function finishBlitzMode() {
  stopActiveTimers();
  isLevelLockedAnim = true;
  const prevBest = currentUser?.bestBlitzScore || 0;
  const isNewRecord = blitzState.solved > prevBest && blitzState.solved > 0;

  currentUser = saveCurrentUser((u) => {
    u.blitzGames = (u.blitzGames || 0) + 1;
    u.bestBlitzScore = Math.max(u.bestBlitzScore || 0, blitzState.solved);
    return u;
  });

  checkAndAwardAchievements();

  document.getElementById('blitz-res-solved').textContent = String(blitzState.solved);
  document.getElementById('blitz-res-earned').textContent = `${blitzState.earned} ⭐`;
  document.getElementById('blitz-res-best').textContent = String(currentUser.bestBlitzScore || 0);
  const recBanner = document.getElementById('blitz-record-banner');
  recBanner.textContent = t('blitzNewRecord');
  recBanner.classList.toggle('hidden', !isNewRecord);

  if (isNewRecord) {
    soundFX.playMilestone();
    launchConfetti();
  } else {
    soundFX.playWin();
  }

  openModal('blitz-end');
  triggerOnlineSync();
}

function startFriendDuel(seedOverride = null) {
  stopActiveTimers();
  gameMode = 'challenge';
  const seed = seedOverride || ((Date.now() % 900000) + 100000);
  const picked = shuffleWithRng(ALL_LEVELS, seededRng(seed)).slice(0, DUEL_COUNT);

  duelState = {
    ...duelState,
    timerId: null,
    elapsedSec: 0,
    seed,
    levels: picked,
    idx: 0,
    solved: 0,
    shareUrl: '',
  };

  showScreen('game');
  loadBoardForLevel(duelState.levels[0], seed);
  preloadNextPhotos(duelState.levels[1]);

  duelState.timerId = setInterval(() => {
    if (gameMode !== 'challenge') {
      stopActiveTimers();
      return;
    }
    duelState.elapsedSec += 1;
    renderHud();
  }, 1000);
}

function finishFriendDuel() {
  stopActiveTimers();
  isLevelLockedAnim = true;

  const mySolved = duelState.solved;
  const myTime = Math.max(1, duelState.elapsedSec);
  const inc = duelState.incoming;
  let verdictHtml = '';
  let bonusPts = 0;

  if (inc) {
    const iWon = mySolved > inc.solved || (mySolved === inc.solved && myTime < inc.time);
    const isTie = mySolved === inc.solved && myTime === inc.time;
    if (iWon) {
      verdictHtml = t('duelWinMsg');
      bonusPts = 20;
    } else if (isTie) {
      verdictHtml = t('duelTieMsg');
      bonusPts = 10;
    } else {
      verdictHtml = t('duelLoseMsg');
      bonusPts = 5;
    }
  } else {
    verdictHtml = t('duelCreatedMsg');
    bonusPts = mySolved >= 3 ? 10 : 5;
  }

  currentUser = saveCurrentUser((u) => {
    u.points = (u.points || 0) + bonusPts;
    u.totalEarned = (u.totalEarned || 0) + bonusPts;
    u.challengesCompleted = (u.challengesCompleted || 0) + 1;
    return u;
  });

  checkAndAwardAchievements();
  triggerOnlineSync();

  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const params = new URLSearchParams({
    c: String(duelState.seed),
    from: currentUser?.displayName || 'Player',
    s: String(mySolved),
    t: String(myTime),
  });
  duelState.shareUrl = `${baseUrl}?${params.toString()}`;

  document.getElementById('duel-intro-view').classList.add('hidden');
  document.getElementById('duel-result-view').classList.remove('hidden');
  document.getElementById('duel-res-headline').textContent = t('duelFinishTitle');
  document.getElementById('duel-res-detail').textContent = t('duelYourResult', mySolved, myTime);
  document.getElementById('duel-res-verdict').textContent = verdictHtml;

  soundFX.playWin();
  launchConfetti();
  duelState.incoming = null;
  openModal('challenge');
}

function skipTimedWord() {
  if (isLevelLockedAnim) return;
  if (gameMode === 'blitz') {
    blitzState.timeLeft = Math.max(0, blitzState.timeLeft - 5);
    soundFX.playDelete();
    showToast(t('blitzSkippedToast'), 1100);
    if (blitzState.timeLeft <= 0) {
      finishBlitzMode();
      return;
    }
    blitzState.queueIdx = (blitzState.queueIdx + 1) % blitzState.queue.length;
    markBlitzWordSeen(blitzState.queue[blitzState.queueIdx]?.id);
    loadBoardForLevel(blitzState.queue[blitzState.queueIdx], blitzState.queueIdx * 31);
    preloadNextPhotos(blitzState.queue[(blitzState.queueIdx + 1) % blitzState.queue.length]);
    return;
  }
  if (gameMode === 'challenge') {
    soundFX.playDelete();
    duelState.idx += 1;
    if (duelState.idx >= duelState.levels.length) {
      finishFriendDuel();
    } else {
      loadBoardForLevel(duelState.levels[duelState.idx], duelState.seed + duelState.idx);
      preloadNextPhotos(duelState.levels[duelState.idx + 1]);
    }
  }
}

function preloadNextPhotos(nextLevel) {
  if (!nextLevel) return;
  const img1 = new Image();
  img1.src = nextLevel.photo1;
  const img2 = new Image();
  img2.src = nextLevel.photo2;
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
  const level = activeLevel;
  const container = document.getElementById('answer-slots');
  const len = level.word.length;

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
  const level = activeLevel;
  const hints = getLevelHints(level.id);

  document.getElementById('hud-avatar').textContent = currentUser?.avatar || '🎭';
  document.getElementById('hud-username').textContent = currentUser?.displayName || 'სტუმარი';
  document.getElementById('hud-points').textContent = String(currentUser?.points ?? 0);

  if (activeScreen === 'home') renderHomeHub();
  if (activeScreen === 'sports') {
    document.getElementById('sports-points').textContent = String(currentUser?.points ?? 0);
  }

  const isTimed = gameMode === 'blitz' || gameMode === 'challenge';
  document.getElementById('standard-meta').classList.toggle('hidden', isTimed);
  document.getElementById('timed-meta').classList.toggle('hidden', !isTimed);
  document.getElementById('hint-bar').classList.toggle('hidden', isTimed);

  if (isTimed) {
    const timerEl = document.getElementById('hud-timer');
    const scoreEl = document.getElementById('hud-timed-score');
    const skipLbl = document.getElementById('lbl-timed-skip');

    if (gameMode === 'blitz') {
      timerEl.textContent = `⏱️ ${blitzState.timeLeft}წმ`;
      timerEl.classList.toggle('urgent', blitzState.timeLeft <= 10);
      scoreEl.textContent = `${blitzState.solved} · ${blitzState.earned} ⭐`;
      skipLbl.textContent = t('blitzSkipBtn');
    } else {
      timerEl.textContent = t('duelHudLabel', duelState.idx + 1, DUEL_COUNT, duelState.elapsedSec);
      timerEl.classList.remove('urgent');
      scoreEl.textContent = `${duelState.solved}/${DUEL_COUNT}`;
      skipLbl.textContent = t('duelSkipBtn');
    }
  } else {
    const lvlBadge = document.getElementById('hud-level');
    const tierEl = document.getElementById('hud-tier');
    const streakEl = document.getElementById('hud-streak');

    if (gameMode === 'campaign') {
      const tier = DIFFICULTY_TIERS[level.tier];
      lvlBadge.textContent = t('levelProgress', level.id, LEVELS.length);
      tierEl.textContent = prefs.lang === 'en' ? tier.en : tier.ka;
      tierEl.style.color = tier.color;
      tierEl.style.background = `${tier.color}26`;
      streakEl.textContent = `🔥 ${currentUser?.streak ?? 0}`;
    } else if (gameMode === 'pack' && activePack) {
      lvlBadge.textContent = `${activePack.icon} ${activePackIdx + 1}/${activePack.levels.length}`;
      tierEl.textContent = prefs.lang === 'en' ? activePack.en : activePack.ka;
      tierEl.style.color = activePack.color;
      tierEl.style.background = `${activePack.color}26`;
      streakEl.textContent = `🔥 ${currentUser?.streak ?? 0}`;
    } else if (gameMode === 'daily') {
      lvlBadge.textContent = `📅 ${t('dailyModeBadge')}`;
      tierEl.textContent = getLocalDateStr();
      tierEl.style.color = '#fbbf24';
      tierEl.style.background = 'rgba(251, 191, 36, 0.16)';
      streakEl.textContent = `🔥 ${currentUser?.dailyStreak ?? 0}`;
    }
  }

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
  document.documentElement.setAttribute('data-skin', currentUser?.activeTheme || 'dark');
  document.documentElement.setAttribute('lang', prefs.lang);
  document.getElementById('meta-theme-color').setAttribute(
    'content',
    prefs.theme === 'light' ? '#f1f5f9' : '#0b101b'
  );
  soundFX.setEnabled(prefs.sound);

  document.getElementById('toggle-theme').checked = prefs.theme === 'light';
  document.getElementById('toggle-sound').checked = prefs.sound;
  const langCode = prefs.lang.toUpperCase();
  document.getElementById('btn-lang').textContent = langCode;
  document.getElementById('btn-home-lang').textContent = langCode;
  document.getElementById('btn-welcome-lang').textContent = langCode;
  document.getElementById('btn-game-home').textContent = t('homeBackBtn');
  document.getElementById('btn-sports-home').textContent = t('homeBackBtn');

  // Welcome Auth screen strings
  document.getElementById('btn-auth-back').textContent = t('authBackBtn');
  document.getElementById('welcome-title').textContent = t('appTitle');
  document.getElementById('welcome-tagline').textContent = t('welcomeTagline');
  document.getElementById('welcome-f1').textContent = t('welcomeFeature1');
  document.getElementById('welcome-f2').textContent = t('welcomeFeature2');
  document.getElementById('welcome-f3').textContent = t('welcomeFeature3');
  document.getElementById('welcome-tab-login').textContent = t('tabLogin');
  document.getElementById('welcome-tab-register').textContent = t('tabRegister');
  document.getElementById('lbl-w-login-user').textContent = t('lblUsername');
  document.getElementById('lbl-w-login-pass').textContent = t('lblPassword');
  document.getElementById('btn-w-login-submit').textContent = t('btnLoginSubmit');
  document.getElementById('lbl-w-reg-user').textContent = t('lblUsername');
  document.getElementById('welcome-reg-username').placeholder = t('phUsername');
  document.getElementById('lbl-w-reg-display').textContent = t('lblDisplayName');
  document.getElementById('welcome-reg-display').placeholder = t('phDisplayName');
  document.getElementById('lbl-w-reg-pass').textContent = t('lblPassword');
  document.getElementById('lbl-w-reg-avatar').textContent = t('lblAvatar');
  document.getElementById('btn-w-register-submit').textContent = t('btnRegisterSubmit');
  document.getElementById('btn-w-forgot-pass').textContent = t('btnForgotPass');
  document.getElementById('lbl-w-reset-hint').textContent = t('resetPassHint');
  document.getElementById('lbl-w-reset-user').textContent = t('lblUsername');
  document.getElementById('welcome-reset-username').placeholder = t('phUsername');
  document.getElementById('lbl-w-reset-pass').textContent = t('lblNewPass');
  document.getElementById('btn-w-reset-submit').textContent = t('btnResetSubmit');
  document.getElementById('btn-w-back-login').textContent = t('btnBackToLogin');
  document.getElementById('btn-welcome-guest').textContent = t('btnGuestPlay');

  // Home Hub static strings
  document.getElementById('home-continue-title').textContent = t('homeContinueTitle');
  document.getElementById('btn-home-continue').textContent = t('homeContinueBtn');
  document.getElementById('home-sports-badge').textContent = t('homeSportsBadge');
  document.getElementById('home-sports-title').textContent = t('homeSportsTitle');
  document.getElementById('home-sports-desc').textContent = t('homeSportsDesc');
  document.getElementById('home-movies-badge').textContent = t('homeMoviesBadge');
  document.getElementById('home-movies-title').textContent = t('homeMoviesTitle');
  document.getElementById('home-movies-desc').textContent = t('homeMoviesDesc');
  document.getElementById('home-movies-count').textContent =
    prefs.lang === 'en'
      ? `${MOVIES_SERIES_QUESTIONS.length} ❓ · Solo / 1v1`
      : `${MOVIES_SERIES_QUESTIONS.length} ❓ · სოლო / 1v1`;
  document.getElementById('home-solo-title').textContent = t('homeSoloTitle');
  document.getElementById('home-solo-sub').textContent = t('homeSoloSub');
  document.getElementById('lbl-home-daily').textContent = t('dailyTitle');
  document.getElementById('lbl-home-blitz').textContent = t('navBlitz');
  document.getElementById('lbl-home-packs').textContent = t('navPacks');
  document.getElementById('lbl-home-duel').textContent = t('navDuel');
  document.getElementById('lbl-dock-shop').textContent = prefs.lang === 'en' ? 'Shop' : 'მაღაზია';
  document.getElementById('lbl-dock-records').textContent = prefs.lang === 'en' ? 'Top-50' : 'ტოპ-50';
  document.getElementById('lbl-dock-install').textContent = t('installTitle');

  // Sports Arena static strings
  document.getElementById('sports-screen-title').textContent = t('sportsTitle');
  document.getElementById('btn-sports-next').textContent = t('sportsNextBtn');

  // Live 1v1 Duel strings
  document.getElementById('btn-duel-home').textContent = t('homeBackBtn');
  document.getElementById('duel-screen-title').textContent = t('duelScreenTitle');
  document.getElementById('tab-duel-create').textContent = t('duelTabCreate');
  document.getElementById('tab-duel-join').textContent = t('duelTabJoin');
  document.getElementById('lbl-duel-topic').textContent = t('duelTopicLabel');
  document.getElementById('lbl-duel-count').textContent = t('duelCountLabel');
  document.getElementById('btn-duel-create-room').textContent = t('duelCreateRoomBtn');
  document.getElementById('btn-duel-solo').textContent = t('duelSoloBtn');
  document.getElementById('lbl-duel-join-hint').textContent = t('duelJoinHint');
  document.getElementById('lbl-duel-join-code').textContent = t('duelJoinCodeLbl');
  document.getElementById('btn-duel-join-room').textContent = t('duelJoinRoomBtn');
  document.getElementById('lbl-duel-room-code').textContent = t('duelRoomCodeLbl');
  document.getElementById('btn-duel-share-room').textContent = t('duelShareRoomBtn');
  document.getElementById('btn-duel-go-home').textContent = t('homeBackBtn');
  document.getElementById('btn-duel-new-match').textContent = t('duelNewMatchBtn');
  if (activeScreen === 'duel') {
    if (liveDuel.view === 'setup') renderDuelSetup();
    else if (liveDuel.view === 'lobby') renderDuelLobby();
    else if (liveDuel.view === 'play') renderDuelQuestion();
    else if (liveDuel.view === 'finish') renderDuelFinish();
  }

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
  document.getElementById('btn-switch-account').textContent = t('accSwitchBtn');
  document.getElementById('btn-logout').textContent = t('accLogoutBtn');
  document.getElementById('lbl-acc-bal').textContent = t('statBalance');
  document.getElementById('lbl-acc-solved').textContent = t('statSolved');
  document.getElementById('lbl-acc-streak').textContent = t('statBestStreak');
  document.getElementById('acc-guest-title').textContent = t('accGuestTitle');
  document.getElementById('acc-guest-desc').textContent = t('accGuestDesc');
  document.getElementById('btn-guest-open-auth').textContent = t('accGuestCta');
  if (activeScreen === 'home') renderHomeHub();

  // Records, Levels, Daily, Packs, Shop, Blitz, Duel, Help, Settings, Install
  document.getElementById('records-title').textContent = t('recordsTitle');
  document.getElementById('lbl-rec-earned').textContent = t('statTotalEarned');
  document.getElementById('lbl-rec-solved').textContent = t('statSolved');
  document.getElementById('lbl-rec-streak').textContent = t('statBestStreak');
  document.getElementById('lbl-rec-nohint').textContent = t('statNoHint');
  document.getElementById('leaderboard-heading').textContent = t('leaderboardHeading');
  document.getElementById('tab-lb-global').textContent = t('lbTabGlobal');
  document.getElementById('tab-lb-local').textContent = t('lbTabLocal');
  document.getElementById('lb-guest-note').textContent = t('lbGuestPrompt');
  document.getElementById('records-online-note').textContent = t('recordsOnlineNote');

  document.getElementById('levels-title').textContent = t('levelsTitle');
  document.getElementById('levels-subtitle').textContent = t('levelsSubtitle');

  document.getElementById('daily-title').textContent = t('dailyTitle');
  document.getElementById('daily-subtitle').textContent = t('dailySubtitle');
  document.getElementById('lbl-daily-streak').textContent = t('dailyStreakLbl');
  document.getElementById('lbl-daily-best').textContent = t('dailyBestStreakLbl');
  document.getElementById('lbl-daily-total').textContent = t('dailyTotalLbl');
  document.getElementById('btn-play-daily').textContent = t('dailyPlayBtn');

  document.getElementById('packs-title').textContent = t('packsTitle');
  document.getElementById('packs-subtitle').textContent = t('packsSubtitle');

  document.getElementById('shop-title').textContent = t('shopTitle');
  document.getElementById('tab-shop-themes').textContent = t('shopTabThemes');
  document.getElementById('tab-shop-avatars').textContent = t('shopTabAvatars');
  document.getElementById('tab-shop-medals').textContent = t('shopTabMedals');

  document.getElementById('blitz-end-title').textContent = t('blitzEndTitle');
  document.getElementById('lbl-blitz-solved').textContent = t('blitzSolvedLbl');
  document.getElementById('lbl-blitz-earned').textContent = t('blitzEarnedLbl');
  document.getElementById('lbl-blitz-best').textContent = t('blitzBestLbl');
  document.getElementById('btn-blitz-again').textContent = t('blitzAgainBtn');
  document.getElementById('btn-blitz-back').textContent = t('blitzBackBtn');

  document.getElementById('duel-title').textContent = t('duelTitle');
  document.getElementById('duel-create-desc').textContent = t('duelCreateDesc');
  document.getElementById('btn-duel-copy').textContent = t('duelCopyLinkBtn');
  document.getElementById('btn-duel-back').textContent = t('duelBackBtn');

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
  if (activeScreen === 'home') renderHomeHub();
  if (activeScreen === 'sports') renderSportChallenge();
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
  const level = activeLevel;
  const guess = currentSlots.map((s) => s?.char || '').join('');
  if (guess === level.word) {
    handleLevelWin(level);
    return;
  }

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
  showToast(t('wrongWordToast'), 1400);
}

function checkAndAwardAchievements() {
  if (!currentUser) return;
  const newly = evaluateNewAchievements(currentUser, THEMATIC_PACKS);
  if (newly.length === 0) return;

  const bonusSum = newly.reduce((acc, a) => acc + a.reward, 0);
  currentUser = saveCurrentUser((u) => {
    u.points = (u.points || 0) + bonusSum;
    u.totalEarned = (u.totalEarned || 0) + bonusSum;
    u.unlockedAchievements = Array.from(
      new Set([...(u.unlockedAchievements || []), ...newly.map((a) => a.id)])
    );
    return u;
  });

  newly.forEach((ach, i) => {
    setTimeout(() => {
      const name = prefs.lang === 'en' ? ach.en : ach.ka;
      showToast(t('medalUnlockedToast', ach.icon, name, ach.reward), 2800);
    }, i * 900);
  });
}

function handleLevelWin(level) {
  isLevelLockedAnim = true;

  if (gameMode === 'blitz') {
    blitzState.solved += 1;
    blitzState.earned += 10;
    blitzState.timeLeft = Math.min(90, blitzState.timeLeft + 12);
    currentUser = saveCurrentUser((u) => {
      u.points = (u.points || 0) + 10;
      u.totalEarned = (u.totalEarned || 0) + 10;
      return u;
    });
    soundFX.playWin();
    showToast(t('blitzCorrectToast'), 1100);
    setTimeout(() => {
      if (gameMode !== 'blitz') return;
      blitzState.queueIdx = (blitzState.queueIdx + 1) % blitzState.queue.length;
      markBlitzWordSeen(blitzState.queue[blitzState.queueIdx]?.id);
      loadBoardForLevel(blitzState.queue[blitzState.queueIdx], blitzState.queueIdx * 31);
      preloadNextPhotos(blitzState.queue[(blitzState.queueIdx + 1) % blitzState.queue.length]);
    }, 450);
    return;
  }

  if (gameMode === 'challenge') {
    duelState.solved += 1;
    soundFX.playWin();
    setTimeout(() => {
      if (gameMode !== 'challenge') return;
      duelState.idx += 1;
      if (duelState.idx >= duelState.levels.length) {
        finishFriendDuel();
      } else {
        loadBoardForLevel(duelState.levels[duelState.idx], duelState.seed + duelState.idx);
        preloadNextPhotos(duelState.levels[duelState.idx + 1]);
      }
    }, 450);
    return;
  }

  const hints = getLevelHints(level.id);
  const usedAnyHint = Boolean(
    hints.firstLetter || hints.removedDistractors || hints.textClue
  );

  let alreadySolved = false;
  let baseReward = 12;
  if (gameMode === 'campaign') {
    alreadySolved = (currentUser.solvedIds || []).includes(level.id);
    baseReward = DIFFICULTY_TIERS[level.tier].baseReward;
  } else if (gameMode === 'pack') {
    alreadySolved = (currentUser.solvedPackIds || []).includes(level.id);
    baseReward = level.baseReward || 20;
  } else if (gameMode === 'daily') {
    const today = getLocalDateStr();
    alreadySolved = Boolean(currentUser.dailyHistory?.[today]);
    baseReward = 35;
  }

  let breakdown = [];
  let totalAdded = 0;

  if (!alreadySolved) {
    const noHintBonus = usedAnyHint ? 0 : 5;
    let streakBonus = 0;
    let milestoneBonus = 0;

    if (gameMode === 'daily') {
      const today = getLocalDateStr();
      const yest = getYesterdayStr(today);
      const nextDailyStreak = currentUser.dailyHistory?.[yest] ? (currentUser.dailyStreak || 0) + 1 : 1;
      streakBonus = Math.min(25, (nextDailyStreak - 1) * 5);
      totalAdded = baseReward + noHintBonus + streakBonus;

      breakdown.push({ label: t('dailyRewardLabel'), value: `+${baseReward} ⭐` });
      if (noHintBonus > 0) breakdown.push({ label: t('rewardNoHint'), value: `+${noHintBonus} ⭐` });
      if (streakBonus > 0) breakdown.push({ label: t('rewardStreak'), value: `+${streakBonus} ⭐` });
      breakdown.push({ label: t('rewardTotal'), value: `+${totalAdded} ⭐`, isTotal: true });

      currentUser = saveCurrentUser((u) => {
        u.points = (u.points || 0) + totalAdded;
        u.totalEarned = (u.totalEarned || 0) + totalAdded;
        u.dailyHistory = { ...(u.dailyHistory || {}), [today]: true };
        u.dailyStreak = nextDailyStreak;
        u.bestDailyStreak = Math.max(u.bestDailyStreak || 0, nextDailyStreak);
        if (!usedAnyHint) u.noHintWins = (u.noHintWins || 0) + 1;
        return u;
      });
      soundFX.playWin();
    } else {
      streakBonus = Math.min(15, (currentUser.streak || 0) * 2);
      const nextSolvedCount = totalSolvedCount(currentUser) + 1;
      milestoneBonus = nextSolvedCount % 5 === 0 ? 25 : 0;

      totalAdded = baseReward + noHintBonus + streakBonus + milestoneBonus;
      breakdown.push({ label: t('rewardBase'), value: `+${baseReward} ⭐` });
      if (noHintBonus > 0) breakdown.push({ label: t('rewardNoHint'), value: `+${noHintBonus} ⭐` });
      if (streakBonus > 0) breakdown.push({ label: t('rewardStreak'), value: `+${streakBonus} ⭐` });
      if (milestoneBonus > 0) breakdown.push({ label: t('rewardMilestone'), value: `+${milestoneBonus} ⭐` });
      breakdown.push({ label: t('rewardTotal'), value: `+${totalAdded} ⭐`, isTotal: true });

      currentUser = saveCurrentUser((u) => {
        u.points = (u.points || 0) + totalAdded;
        u.totalEarned = (u.totalEarned || 0) + totalAdded;
        if (gameMode === 'campaign') {
          u.solvedIds = Array.from(new Set([...(u.solvedIds || []), level.id]));
          if (activeLevelIdx >= (u.currentLevelIdx || 0) && activeLevelIdx + 1 < LEVELS.length) {
            u.currentLevelIdx = activeLevelIdx + 1;
          }
        } else if (gameMode === 'pack') {
          u.solvedPackIds = Array.from(new Set([...(u.solvedPackIds || []), level.id]));
        }
        u.streak = (u.streak || 0) + 1;
        u.bestStreak = Math.max(u.bestStreak || 0, u.streak);
        if (!usedAnyHint) u.noHintWins = (u.noHintWins || 0) + 1;
        return u;
      });

      if (milestoneBonus > 0) soundFX.playMilestone();
      else soundFX.playWin();
    }

    checkAndAwardAchievements();
    triggerOnlineSync();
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
  let isEnd = false;
  if (gameMode === 'campaign') isEnd = activeLevelIdx === LEVELS.length - 1;
  else if (gameMode === 'pack' && activePack) isEnd = activePackIdx === activePack.levels.length - 1;
  else if (gameMode === 'daily') isEnd = true;

  document.getElementById('victory-title').textContent =
    gameMode === 'campaign' && isEnd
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
  nextBtn.classList.toggle('hidden', isEnd);
  openModal('victory');
}

// Hints
function buyFirstLetterHint() {
  if (isLevelLockedAnim) return;
  if (gameMode === 'blitz' || gameMode === 'challenge') {
    showToast(t('blitzNoHintsToast'));
    return;
  }
  const level = activeLevel;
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

  if (currentSlots[0]) {
    const prevTile = trayTiles.find((item) => item.id === currentSlots[0].trayId);
    if (prevTile) prevTile.used = false;
    currentSlots[0] = null;
  }

  const firstChar = level.word[0];
  let match = trayTiles.find((item) => !item.used && !item.eliminated && item.char === firstChar);
  if (!match) {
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
  if (gameMode === 'blitz' || gameMode === 'challenge') {
    showToast(t('blitzNoHintsToast'));
    return;
  }
  const level = activeLevel;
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
  if (gameMode === 'blitz' || gameMode === 'challenge') {
    showToast(t('blitzNoHintsToast'));
    return;
  }
  const level = activeLevel;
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
  const names = [
    'auth',
    'victory',
    'records',
    'levels',
    'zoom',
    'help',
    'settings',
    'bonus',
    'daily',
    'packs',
    'shop',
    'blitz-end',
    'challenge',
    'install',
  ];
  for (const m of names) {
    document.getElementById(`modal-${m}`).classList.toggle('hidden', m !== name);
  }
  if (name === 'auth') renderAuthModal();
  if (name === 'records') renderRecordsModal();
  if (name === 'levels') renderLevelsModal();
  if (name === 'bonus') renderBonusModal();
  if (name === 'daily') renderDailyModal();
  if (name === 'packs') renderPacksModal();
  if (name === 'shop') renderShopModal();
  if (name === 'install') updateInstallModal();
  backdropEl.classList.remove('hidden');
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

function renderDailyModal() {
  const today = getLocalDateStr();
  const history = currentUser?.dailyHistory || {};
  const isDone = Boolean(history[today]);

  document.getElementById('daily-cur-streak').textContent = String(currentUser?.dailyStreak || 0);
  document.getElementById('daily-best-streak').textContent = String(currentUser?.bestDailyStreak || 0);
  document.getElementById('daily-total-days').textContent = String(Object.keys(history).length);

  const statusBox = document.getElementById('daily-status-box');
  statusBox.textContent = isDone ? t('dailyStatusDone') : t('dailyStatusOpen');
  statusBox.style.color = isDone ? 'var(--accent)' : 'var(--gold)';

  // Build current month calendar
  const calEl = document.getElementById('daily-calendar');
  calEl.innerHTML = '';
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const firstDow = (new Date(y, m, 1).getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(y, m + 1, 0).getDate();

  for (let i = 0; i < firstDow; i++) {
    const empty = document.createElement('div');
    empty.className = 'cal-day empty';
    calEl.appendChild(empty);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const cell = document.createElement('div');
    cell.className = 'cal-day';
    if (history[dStr]) cell.classList.add('done');
    if (dStr === today) cell.classList.add('today');
    cell.textContent = history[dStr] ? '✓' : String(d);
    calEl.appendChild(cell);
  }
}

function renderPacksModal() {
  const listEl = document.getElementById('packs-list');
  listEl.innerHTML = '';
  const solvedPack = new Set(currentUser?.solvedPackIds || []);

  for (const pack of THEMATIC_PACKS) {
    const card = document.createElement('div');
    card.className = 'pack-card';

    const head = document.createElement('div');
    head.className = 'pack-head';
    head.style.color = pack.color;

    const title = document.createElement('span');
    title.textContent = `${pack.icon} ${prefs.lang === 'en' ? pack.en : pack.ka} (+${pack.baseReward} ⭐)`;
    const doneCnt = pack.levels.filter((l) => solvedPack.has(l.id)).length;
    const prog = document.createElement('span');
    prog.textContent = `${doneCnt}/${pack.levels.length}`;
    head.appendChild(title);
    head.appendChild(prog);
    card.appendChild(head);

    const grid = document.createElement('div');
    grid.className = 'tier-grid';
    pack.levels.forEach((lvl, idx) => {
      const isSolved = solvedPack.has(lvl.id);
      const isCurrent = gameMode === 'pack' && activePack?.id === pack.id && activePackIdx === idx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lvl-node';
      if (isCurrent) btn.classList.add('current');
      else if (isSolved) btn.classList.add('solved');
      btn.textContent = isSolved ? `${idx + 1}✓` : String(idx + 1);
      btn.addEventListener('click', () => {
        closeModals();
        startPackLevel(pack.id, idx);
      });
      grid.appendChild(btn);
    });

    card.appendChild(grid);
    listEl.appendChild(card);
  }
}

function renderShopModal() {
  const totalEarned = currentUser?.totalEarned || 0;
  const rank = getUserRank(totalEarned);
  const nextRank = getNextRank(totalEarned);
  const league = getLeague(totalEarned);

  document.getElementById('rank-name').textContent = `${rank.icon} ${prefs.lang === 'en' ? rank.en : rank.ka}`;
  document.getElementById('rank-league').textContent = `${league.icon} ${prefs.lang === 'en' ? league.en : league.ka}`;

  if (nextRank) {
    const span = Math.max(1, nextRank.minScore - rank.minScore);
    const pct = Math.min(100, Math.round(((totalEarned - rank.minScore) / span) * 100));
    document.getElementById('rank-bar-fill').style.width = `${pct}%`;
    document.getElementById('rank-next').textContent = t(
      'rankNextLabel',
      prefs.lang === 'en' ? nextRank.en : nextRank.ka,
      nextRank.minScore
    );
  } else {
    document.getElementById('rank-bar-fill').style.width = '100%';
    document.getElementById('rank-next').textContent = t('rankMaxLabel');
  }

  // Themes panel
  const themesEl = document.getElementById('shop-panel-themes');
  themesEl.innerHTML = '';
  const ownedThemes = new Set(currentUser?.ownedThemes || ['dark']);
  const activeTheme = currentUser?.activeTheme || 'dark';

  for (const th of SHOP_THEMES) {
    const card = document.createElement('div');
    card.className = 'shop-card';

    const sw = document.createElement('div');
    sw.className = 'shop-swatch';
    sw.style.background = `linear-gradient(135deg, ${th.bg} 45%, ${th.accent} 100%)`;

    const name = document.createElement('div');
    name.className = 'shop-item-name';
    name.textContent = prefs.lang === 'en' ? th.en : th.ka;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'shop-item-btn';
    const isOwned = ownedThemes.has(th.id);
    const isEquipped = activeTheme === th.id;

    if (isEquipped) {
      btn.classList.add('active');
      btn.textContent = t('shopEquippedBadge');
      btn.disabled = true;
    } else if (isOwned) {
      btn.classList.add('equip');
      btn.textContent = t('shopEquipBtn');
      btn.addEventListener('click', () => {
        currentUser = saveCurrentUser((u) => {
          u.activeTheme = th.id;
          return u;
        });
        soundFX.playKey();
        applyPrefsAndTranslations();
        renderShopModal();
      });
    } else {
      btn.textContent = t('shopBuyBtn', th.price);
      btn.addEventListener('click', () => {
        if ((currentUser?.points || 0) < th.price) {
          soundFX.playError();
          showToast(t('notEnoughPoints', th.price));
          return;
        }
        currentUser = saveCurrentUser((u) => {
          u.points -= th.price;
          u.ownedThemes = Array.from(new Set([...(u.ownedThemes || ['dark']), th.id]));
          u.activeTheme = th.id;
          return u;
        });
        soundFX.playHintBuy();
        showToast(t('shopBoughtToast'));
        renderHud();
        applyPrefsAndTranslations();
        renderShopModal();
      });
    }

    card.appendChild(sw);
    card.appendChild(name);
    card.appendChild(btn);
    themesEl.appendChild(card);
  }

  // Avatars panel
  const avatarsEl = document.getElementById('shop-panel-avatars');
  avatarsEl.innerHTML = '';
  const ownedAvatars = new Set(currentUser?.ownedAvatars || []);

  for (const av of SHOP_AVATARS) {
    const card = document.createElement('div');
    card.className = 'shop-card';

    const icon = document.createElement('div');
    icon.className = 'shop-av-big';
    icon.textContent = av.id;

    const name = document.createElement('div');
    name.className = 'shop-item-name';
    name.textContent = prefs.lang === 'en' ? av.en : av.ka;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'shop-item-btn';
    const isOwned = ownedAvatars.has(av.id);
    const isEquipped = currentUser?.avatar === av.id;

    if (isEquipped) {
      btn.classList.add('active');
      btn.textContent = t('shopEquippedBadge');
      btn.disabled = true;
    } else if (isOwned) {
      btn.classList.add('equip');
      btn.textContent = t('shopEquipBtn');
      btn.addEventListener('click', () => {
        currentUser = saveCurrentUser((u) => {
          u.avatar = av.id;
          return u;
        });
        soundFX.playKey();
        renderHud();
        renderShopModal();
        triggerOnlineSync();
      });
    } else {
      btn.textContent = t('shopBuyBtn', av.price);
      btn.addEventListener('click', () => {
        if ((currentUser?.points || 0) < av.price) {
          soundFX.playError();
          showToast(t('notEnoughPoints', av.price));
          return;
        }
        currentUser = saveCurrentUser((u) => {
          u.points -= av.price;
          u.ownedAvatars = Array.from(new Set([...(u.ownedAvatars || []), av.id]));
          u.avatar = av.id;
          return u;
        });
        soundFX.playHintBuy();
        showToast(t('shopBoughtToast'));
        renderHud();
        renderShopModal();
        triggerOnlineSync();
      });
    }

    card.appendChild(icon);
    card.appendChild(name);
    card.appendChild(btn);
    avatarsEl.appendChild(card);
  }

  // Medals panel
  const medalsEl = document.getElementById('shop-panel-medals');
  medalsEl.innerHTML = '';
  const unlockedSet = new Set(currentUser?.unlockedAchievements || []);

  for (const ach of ACHIEVEMENTS) {
    const isUn = unlockedSet.has(ach.id);
    const row = document.createElement('div');
    row.className = `medal-row${isUn ? ' unlocked' : ''}`;

    const left = document.createElement('div');
    left.className = 'medal-left';
    const ic = document.createElement('span');
    ic.className = 'medal-icon';
    ic.textContent = ach.icon;

    const txt = document.createElement('div');
    const ttl = document.createElement('div');
    ttl.className = 'medal-title';
    ttl.textContent = prefs.lang === 'en' ? ach.en : ach.ka;
    const dsc = document.createElement('div');
    dsc.className = 'medal-desc';
    dsc.textContent = prefs.lang === 'en' ? ach.descEn : ach.descKa;
    txt.appendChild(ttl);
    txt.appendChild(dsc);
    left.appendChild(ic);
    left.appendChild(txt);

    const badge = document.createElement('span');
    badge.className = 'medal-badge';
    badge.textContent = isUn ? t('medalDoneBadge') : `+${ach.reward} ⭐`;

    row.appendChild(left);
    row.appendChild(badge);
    medalsEl.appendChild(row);
  }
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
    checkAndAwardAchievements();
    soundFX.playHintBuy();
    fb.textContent = t('bonusCorrect');
    fb.className = 'bonus-feedback ok';
    showToast(t('bonusCorrect'));
    renderHud();
    triggerOnlineSync();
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
  nextBtn.classList.toggle('hidden', updatedRemaining <= 0);
}

function renderAuthModal() {
  const profileView = document.getElementById('auth-profile-view');
  const guestView = document.getElementById('auth-guest-view');

  if (currentUser && !currentUser.isGuest) {
    profileView.classList.remove('hidden');
    guestView.classList.add('hidden');
    document.getElementById('acc-avatar').textContent = currentUser.avatar;
    document.getElementById('acc-display').textContent = currentUser.displayName;
    document.getElementById('acc-username').textContent = `@${currentUser.username}`;
    document.getElementById('acc-sync-badge').textContent = currentUser.cloudSynced
      ? t('accCloudSynced')
      : t('accLocalOnly');
    document.getElementById('acc-points').textContent = String(currentUser.points || 0);
    document.getElementById('acc-solved').textContent = String(totalSolvedCount(currentUser));
    document.getElementById('acc-streak').textContent = String(currentUser.bestStreak || 0);
  } else {
    profileView.classList.add('hidden');
    guestView.classList.remove('hidden');
  }
}

function renderAvatarPicker() {
  const el = document.getElementById('welcome-avatar-picker');
  if (!el) return;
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

function renderWelcomeSavedLoginChips() {
  const el = document.getElementById('welcome-login-saved');
  const userInput = document.getElementById('welcome-login-username');
  const passInput = document.getElementById('welcome-login-password');
  if (!el) return;
  const accounts = getLocalAccounts();
  el.innerHTML = '';
  if (accounts.length === 0) {
    el.classList.add('hidden');
    return;
  }
  const lbl = document.createElement('span');
  lbl.className = 'saved-accounts-lbl';
  lbl.textContent = t('savedAccountsLabel');
  el.appendChild(lbl);
  for (const acc of accounts) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'saved-account-chip';
    chip.textContent = `${acc.avatar} ${acc.username}`;
    chip.addEventListener('click', () => {
      if (userInput) userInput.value = acc.username;
      if (passInput) {
        passInput.value = '';
        passInput.focus();
      }
    });
    el.appendChild(chip);
  }
  el.classList.remove('hidden');
  if (userInput && !userInput.value && accounts.length === 1) {
    userInput.value = accounts[0].username;
  }
}

function renderLeaderboardRows(rows) {
  const listEl = document.getElementById('leaderboard-list');
  listEl.innerHTML = '';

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

    const lg = getLeague(p.totalEarned);
    const lgSpan = document.createElement('span');
    lgSpan.textContent = lg.icon;

    left.appendChild(rank);
    left.appendChild(av);
    left.appendChild(name);
    left.appendChild(lgSpan);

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
    lvl.textContent = `⏱️${p.bestBlitzScore || 0} · ${p.solvedCount}`;

    const pts = document.createElement('span');
    pts.textContent = `${p.totalEarned} ⭐`;

    right.appendChild(lvl);
    right.appendChild(pts);

    row.appendChild(left);
    row.appendChild(right);
    listEl.appendChild(row);
  });
}

async function renderRecordsModal() {
  document.getElementById('rec-total-earned').textContent = String(currentUser?.totalEarned || 0);
  const fullPoolTotal = LEVELS.length + ALL_PACK_LEVELS.length + SPORTS_CHALLENGES.length;
  document.getElementById('rec-solved').textContent = `${totalSolvedCount(currentUser)}/${fullPoolTotal}`;
  document.getElementById('rec-streak').textContent = String(currentUser?.bestStreak || 0);
  document.getElementById('rec-nohint').textContent = String(currentUser?.noHintWins || 0);

  document.getElementById('tab-lb-global').classList.toggle('active', activeLbTab === 'global');
  document.getElementById('tab-lb-local').classList.toggle('active', activeLbTab === 'local');

  const guestNote = document.getElementById('lb-guest-note');
  guestNote.classList.toggle('hidden', activeLbTab !== 'global' || (currentUser && !currentUser.isGuest));

  const statusEl = document.getElementById('lb-status');
  if (activeLbTab === 'local') {
    statusEl.textContent = '';
    renderLeaderboardRows(getLeaderboard());
    return;
  }

  statusEl.textContent = t('lbLoading');
  document.getElementById('leaderboard-list').innerHTML = '';

  await triggerOnlineSync();
  const res = await fetchGlobalLeaderboard(currentUser?.username, 50);

  if (activeLbTab !== 'global') return;

  if (!res.ok) {
    statusEl.textContent = t('lbOfflineFallback');
    renderLeaderboardRows(getLeaderboard());
    return;
  }

  if (res.rows.length === 0) {
    statusEl.textContent = t('lbEmptyGlobal');
    renderLeaderboardRows([]);
    return;
  }

  statusEl.textContent = t('lbOnlineStatus', res.rows.length);
  renderLeaderboardRows(res.rows);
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
      const isCurrent = gameMode === 'campaign' && idx === activeLevelIdx;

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
        startCampaignLevel(idx);
      });
      grid.appendChild(btn);
    }

    sec.appendChild(grid);
    mapEl.appendChild(sec);
  }
}

function openDuelModal(incoming = null) {
  document.getElementById('duel-intro-view').classList.remove('hidden');
  document.getElementById('duel-result-view').classList.add('hidden');
  const incBanner = document.getElementById('duel-incoming-banner');
  const startBtn = document.getElementById('btn-duel-start');

  if (incoming) {
    duelState.incoming = incoming;
    incBanner.textContent = t('duelIncomingBanner', incoming.from, incoming.solved, incoming.time);
    incBanner.classList.remove('hidden');
    startBtn.textContent = t('duelAcceptBtn');
  } else {
    duelState.incoming = null;
    incBanner.classList.add('hidden');
    startBtn.textContent = t('duelStartBtn');
  }
  openModal('challenge');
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

function showScreen(name) {
  if (activeScreen === 'sports' && name !== 'sports') {
    clearTimeout(sportsAutoNextTimer);
    sportsAutoNextTimer = null;
  }
  if (activeScreen === 'duel' && name !== 'duel') {
    stopLiveDuelTimers();
  }
  activeScreen = name;
  for (const s of ['auth', 'home', 'game', 'sports', 'duel']) {
    const el = document.getElementById(`screen-${s}`);
    if (!el) continue;
    el.classList.toggle('hidden', s !== name);
    if (s === name) el.scrollTop = 0;
  }
  if (name === 'auth') {
    document.getElementById('btn-auth-back').classList.toggle('hidden', !currentUser);
    renderAvatarPicker();
    renderWelcomeSavedLoginChips();
  }
  if (name === 'home') renderHomeHub();
}

function getTopicKeys(topicId) {
  if (topicId === 'photos') return ALL_LEVELS.map((l) => `photo_${l.id}`);
  if (topicId === 'georgia') return GEORGIA_CULTURE_QUESTIONS.map((q) => q.id);
  if (topicId === 'movies') return MOVIES_SERIES_QUESTIONS.map((q) => q.id);
  if (topicId === 'general') return GENERAL_KNOWLEDGE_QUESTIONS.map((q) => q.id);
  if (topicId === 'football') return SPORTS_CHALLENGES.map((s) => `sport_${s.id}`);
  // [TEMP_TURKISH_START]
  if (topicId === 'turkish') return TURKISH_SERIES_QUESTIONS.map((q) => q.id);
  // [TEMP_TURKISH_END]
  return [
    ...ALL_LEVELS.map((l) => `photo_${l.id}`),
    ...GEORGIA_CULTURE_QUESTIONS.map((q) => q.id),
    ...MOVIES_SERIES_QUESTIONS.map((q) => q.id),
    ...GENERAL_KNOWLEDGE_QUESTIONS.map((q) => q.id),
    ...SPORTS_CHALLENGES.map((s) => `sport_${s.id}`),
  ];
}

function getTopicUnseenStats(topicId) {
  const keys = getTopicKeys(topicId);
  const seen = new Set(currentUser?.seenQuizIds || []);
  let unseen = 0;
  for (const k of keys) {
    if (!seen.has(k)) unseen += 1;
  }
  return { unseen, total: keys.length };
}

function startSoloTopic(topicId) {
  stopActiveTimers();
  stopLiveDuelTimers();
  if (!currentUser) currentUser = loginAsGuest(prefs.lang);
  liveDuel = {
    ...liveDuel,
    topic: topicId || 'mixed',
    count: 10,
    solo: true,
    roomCode: '',
    roundNum: 1,
    usedRoomIds: [],
    seed: (Date.now() % 900000) + 100000,
    playerId: getDuelPlayerId(currentUser.username),
    isHost: true,
    room: null,
    view: 'play',
    deck: [],
    idx: 0,
    score: 0,
    correct: 0,
    splitPicks: [null, null, null],
    answered: false,
    wrongOptIds: new Set(),
    qTimeLeft: 20,
    countdownStarted: false,
    rewardGranted: false,
  };
  document.getElementById('duel-points').textContent = String(currentUser.points ?? 0);
  showScreen('duel');
  startDuelMatch();
}

function renderHomeHub() {
  if (!currentUser) return;
  document.getElementById('home-avatar').textContent = currentUser.avatar || '🎭';
  document.getElementById('home-username').textContent = currentUser.displayName || 'სტუმარი';
  document.getElementById('home-points').textContent = String(currentUser.points ?? 0);

  const curIdx = Math.min(LEVELS.length - 1, currentUser.currentLevelIdx || 0);
  const lvl = LEVELS[curIdx];
  const tier = DIFFICULTY_TIERS[lvl.tier];
  const tierName = prefs.lang === 'en' ? tier.en : tier.ka;
  document.getElementById('home-continue-tier').textContent = `${tierName} · 🔥 ${currentUser.streak || 0}`;
  document.getElementById('home-continue-desc').textContent = t(
    'homeContinueDesc',
    lvl.id,
    LEVELS.length,
    currentUser.solvedIds?.length || 0
  );

  const solvedSports = currentUser.solvedSportIds?.length || 0;
  document.getElementById('home-sports-progress').textContent = t(
    'homeSportsProgress',
    solvedSports,
    SPORTS_CHALLENGES.length
  );

  const topicsGrid = document.getElementById('home-solo-topics');
  if (topicsGrid) {
    topicsGrid.innerHTML = '';
    const lang = prefs.lang === 'en' ? 'en' : 'ka';
    for (const tp of DUEL_TOPICS) {
      const stats = getTopicUnseenStats(tp.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'home-topic-btn';
      btn.dataset.soloTopic = tp.id;

      const ic = document.createElement('span');
      ic.className = 'home-topic-icon';
      ic.textContent = tp.icon;

      const info = document.createElement('div');
      info.className = 'home-topic-info';

      const nm = document.createElement('div');
      nm.className = 'home-topic-name';
      nm.textContent = tp[lang];

      const mt = document.createElement('div');
      mt.className = 'home-topic-meta';
      mt.textContent = t('homeSoloLeft', stats.unseen, stats.total);

      info.appendChild(nm);
      info.appendChild(mt);
      btn.appendChild(ic);
      btn.appendChild(info);
      btn.addEventListener('click', () => startSoloTopic(tp.id));
      topicsGrid.appendChild(btn);
    }
  }

  const todayDone = Boolean(currentUser.dailyHistory?.[getLocalDateStr()]);
  document.getElementById('sub-home-daily').textContent = todayDone ? '✓ +35 ⭐' : '+35 ⭐';
  document.getElementById('sub-home-blitz').textContent =
    (currentUser.bestBlitzScore || 0) > 0
      ? `🏆 ${currentUser.bestBlitzScore}`
      : (prefs.lang === 'en' ? '60s Sprint' : '60წმ სპრინტი');
  const packDone = currentUser.solvedPackIds?.length || 0;
  document.getElementById('sub-home-packs').textContent = `${packDone}/${ALL_PACK_LEVELS.length}`;
  document.getElementById('sub-home-duel').textContent = prefs.lang === 'en' ? 'vs Friend' : 'მეგობართან';
}

function enterHomeAfterAuth(user) {
  currentUser = user;
  closeModals();
  showToast(t('welcomeUser', currentUser.displayName));
  applyPrefsAndTranslations();
  if (pendingDuelRoomCode) {
    const code = pendingDuelRoomCode;
    pendingDuelRoomCode = '';
    openDuelScreen(code);
  } else {
    renderHomeHub();
    showScreen('home');
  }
  triggerOnlineSync();
}

// ---------- Sports Arena ----------
function buildSportsOrder() {
  const rng = seededRng(Date.now());
  const solvedSet = new Set(currentUser?.solvedSportIds || []);
  const unsolved = SPORTS_CHALLENGES.filter((c) => !solvedSet.has(c.id));
  const solved = SPORTS_CHALLENGES.filter((c) => solvedSet.has(c.id));
  return [...shuffleWithRng(unsolved, rng), ...shuffleWithRng(solved, rng)];
}

function getActiveSportItem() {
  const list = sportsState.order?.length ? sportsState.order : SPORTS_CHALLENGES;
  return list[sportsState.idx];
}

function resetSportRoundState(idx, orderOverride = null) {
  clearTimeout(sportsAutoNextTimer);
  sportsAutoNextTimer = null;
  sportsState = {
    idx,
    order: orderOverride || (sportsState.order?.length ? sportsState.order : buildSportsOrder()),
    splitPicks: [null, null, null],
    hintUsed: false,
    answered: false,
    wrongOptIds: new Set(),
  };
}

function startSportsArena() {
  stopActiveTimers();
  if (!currentUser) currentUser = loginAsGuest(prefs.lang);
  sportsSession = { ok: 0, wrong: 0 };
  resetSportRoundState(0, buildSportsOrder());
  showScreen('sports');
  renderSportChallenge();
}

function renderSportChallenge() {
  const stage = document.getElementById('sports-stage');
  const clueBox = document.getElementById('sports-clue-box');
  const factBox = document.getElementById('sports-fact-box');
  const hintBtn = document.getElementById('btn-sports-hint');
  const nextBtn = document.getElementById('btn-sports-next');

  document.getElementById('sports-points').textContent = String(currentUser?.points ?? 0);
  document.getElementById('sports-session-pill').textContent = `✅ ${sportsSession.ok} · ❌ ${sportsSession.wrong}`;

  const sportPool = sportsState.order?.length ? sportsState.order : SPORTS_CHALLENGES;
  if (sportsState.idx >= sportPool.length) {
    document.getElementById('sports-type-badge').textContent = t('sportsTitle');
    document.getElementById('sports-progress').textContent = `${sportPool.length} / ${sportPool.length}`;
    document.getElementById('sports-reward-pill').textContent = '🏆';
    clueBox.classList.add('hidden');
    factBox.classList.add('hidden');
    hintBtn.classList.add('hidden');
    nextBtn.classList.add('hidden');
    stage.innerHTML = '';

    const h = document.createElement('h3');
    h.className = 'sports-prompt';
    h.textContent = t('sportsCompleteTitle');
    const p = document.createElement('p');
    p.className = 'muted-text';
    p.style.textAlign = 'center';
    p.textContent = t('sportsCompleteDesc');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'primary-btn full-width';
    btn.textContent = prefs.lang === 'en' ? 'Play Again (Shuffled)' : 'თავიდან დაწყება (არეული)';
    btn.addEventListener('click', () => {
      resetSportRoundState(0, buildSportsOrder());
      renderSportChallenge();
    });
    stage.appendChild(h);
    stage.appendChild(p);
    stage.appendChild(btn);
    return;
  }

  const item = getActiveSportItem();
  const lang = prefs.lang === 'en' ? 'en' : 'ka';
  const typeKeyMap = {
    split3: 'sportsTypeSplit3',
    career: 'sportsTypeCareer',
    stat: 'sportsTypeStat',
    trivia: 'sportsTypeTrivia',
  };

  document.getElementById('sports-type-badge').textContent = t(typeKeyMap[item.type] || 'sportsTypeTrivia');
  document.getElementById('sports-progress').textContent = `${sportsState.idx + 1} / ${sportPool.length}`;
  document.getElementById('sports-reward-pill').textContent = `+${item.reward} ⭐`;

  hintBtn.classList.toggle('hidden', sportsState.answered || sportsState.hintUsed);
  hintBtn.textContent = t('sportsHintBtn', SPORT_HINT_PRICE);
  nextBtn.classList.toggle('hidden', !sportsState.answered);
  nextBtn.textContent = t('sportsNextBtn');

  if (sportsState.hintUsed) {
    clueBox.textContent = `💡 ${item.hint[lang]}`;
    clueBox.classList.remove('hidden');
  } else {
    clueBox.classList.add('hidden');
  }

  if (sportsState.answered) {
    factBox.textContent = `✅ ${item.fact[lang]}`;
    factBox.classList.remove('hidden');
  } else {
    factBox.classList.add('hidden');
  }

  stage.innerHTML = '';
  const promptEl = document.createElement('h3');
  promptEl.className = 'sports-prompt';
  promptEl.textContent = item.prompt[lang];
  stage.appendChild(promptEl);

  if (item.type === 'split3') {
    const layout = document.createElement('div');
    layout.className = 'split3-layout';

    const frame = document.createElement('div');
    frame.className = 'split3-frame';
    item.slices.forEach((sl, pos) => {
      const sliceEl = document.createElement('div');
      sliceEl.className = 'split3-slice';
      sliceEl.dataset.pos = String(pos);
      const img = document.createElement('img');
      img.className = 'slice-img';
      img.src = sl.img;
      img.alt = `${pos + 1}`;
      img.decoding = 'async';
      const tag = document.createElement('span');
      tag.className = 'split3-slice-tag';
      tag.textContent = String(pos + 1);
      sliceEl.appendChild(img);
      sliceEl.appendChild(tag);
      frame.appendChild(sliceEl);
    });
    layout.appendChild(frame);

    const slotLabels = [t('splitSlice1'), t('splitSlice2'), t('splitSlice3')];
    const slotsCol = document.createElement('div');
    slotsCol.className = 'split3-slots-col';
    sportsState.splitPicks.forEach((pickedId, pos) => {
      const slotBtn = document.createElement('button');
      slotBtn.type = 'button';
      slotBtn.className = 'split3-slot';
      const leftSpan = document.createElement('span');
      leftSpan.textContent = slotLabels[pos];
      const rightSpan = document.createElement('strong');
      if (pickedId) {
        const ch = item.choices.find((c) => c.id === pickedId);
        rightSpan.textContent = ch ? `${ch[lang]}${sportsState.answered ? '' : ' ✕'}` : '';
        slotBtn.classList.add('filled');
        if (sportsState.answered) {
          slotBtn.classList.add(pickedId === item.answer[pos] ? 'correct' : 'wrong');
        }
      } else {
        rightSpan.textContent = '—';
      }
      slotBtn.appendChild(leftSpan);
      slotBtn.appendChild(rightSpan);
      if (!sportsState.answered && pickedId) {
        slotBtn.addEventListener('click', () => removeSplitSlot(pos));
      }
      slotsCol.appendChild(slotBtn);
    });
    layout.appendChild(slotsCol);

    if (sportsState.answered) {
      const revRow = document.createElement('div');
      revRow.className = 'split3-reveal-row';
      item.slices.forEach((sl) => {
        const card = document.createElement('div');
        card.className = 'split3-mini-card';
        const img = document.createElement('img');
        img.src = sl.img;
        img.alt = sl[lang];
        const sp = document.createElement('span');
        sp.textContent = sl[lang];
        card.appendChild(img);
        card.appendChild(sp);
        revRow.appendChild(card);
      });
      layout.appendChild(revRow);
    } else {
      const pickLbl = document.createElement('div');
      pickLbl.className = 'split3-pick-label';
      pickLbl.textContent = t('splitPickPrompt');
      layout.appendChild(pickLbl);

      const shuffledChoices = shuffleWithRng(item.choices, seededRng(item.id * 97));
      const choicesGrid = document.createElement('div');
      choicesGrid.className = 'split3-choices';
      const usedSet = new Set(sportsState.splitPicks.filter(Boolean));
      for (const ch of shuffledChoices) {
        const cBtn = document.createElement('button');
        cBtn.type = 'button';
        cBtn.className = `split3-choice${usedSet.has(ch.id) ? ' used' : ''}`;
        cBtn.textContent = ch[lang];
        cBtn.disabled = usedSet.has(ch.id);
        cBtn.addEventListener('click', () => pickSplitChoice(ch.id));
        choicesGrid.appendChild(cBtn);
      }
      layout.appendChild(choicesGrid);

      if (sportsState.splitPicks.every(Boolean)) {
        const checkBtn = document.createElement('button');
        checkBtn.type = 'button';
        checkBtn.className = 'primary-btn full-width';
        checkBtn.id = 'btn-split-check';
        checkBtn.textContent = t('splitCheckBtn');
        checkBtn.addEventListener('click', checkSplit3Answer);
        layout.appendChild(checkBtn);
      }
    }

    stage.appendChild(layout);
    return;
  }

  if (item.type === 'career') {
    const track = document.createElement('div');
    track.className = 'career-track';
    item.clubs[lang].forEach((club, idx) => {
      const chip = document.createElement('span');
      chip.className = 'career-club-chip';
      chip.textContent = club;
      track.appendChild(chip);
      if (idx < item.clubs[lang].length - 1) {
        const arr = document.createElement('span');
        arr.className = 'career-arrow';
        arr.textContent = '→';
        track.appendChild(arr);
      }
    });
    stage.appendChild(track);
  } else if (item.type === 'stat') {
    const grid = document.createElement('div');
    grid.className = 'stat-grid';
    item.stats[lang].forEach((st) => {
      const card = document.createElement('div');
      card.className = 'stat-badge-card';
      card.textContent = st;
      grid.appendChild(card);
    });
    stage.appendChild(grid);
  }

  if (sportsState.answered && item.portrait) {
    const ansOpt = item.options[item.answerIdx];
    const rev = document.createElement('div');
    rev.className = 'sports-reveal-portrait';
    const img = document.createElement('img');
    img.src = item.portrait;
    img.alt = ansOpt[lang];
    const nameEl = document.createElement('strong');
    nameEl.textContent = ansOpt[lang];
    rev.appendChild(img);
    rev.appendChild(nameEl);
    stage.appendChild(rev);
  }

  const optsGrid = document.createElement('div');
  optsGrid.className = 'sports-options-grid';
  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sports-opt';
    btn.textContent = opt[lang];
    if (sportsState.wrongOptIds.has(idx)) {
      btn.classList.add('wrong');
      btn.disabled = true;
    }
    if (sportsState.answered && idx === item.answerIdx) {
      btn.classList.add('correct');
    }
    if (sportsState.answered) {
      btn.disabled = true;
    } else {
      btn.addEventListener('click', () => answerSportMcq(idx));
    }
    optsGrid.appendChild(btn);
  });
  stage.appendChild(optsGrid);
}

function pickSplitChoice(choiceId) {
  if (sportsState.answered) return;
  const emptyIdx = sportsState.splitPicks.findIndex((p) => p === null);
  if (emptyIdx === -1) return;
  soundFX.playKey();
  sportsState.splitPicks[emptyIdx] = choiceId;
  renderSportChallenge();
}

function removeSplitSlot(pos) {
  if (sportsState.answered) return;
  soundFX.playDelete();
  sportsState.splitPicks[pos] = null;
  renderSportChallenge();
}

function checkSplit3Answer() {
  const item = getActiveSportItem();
  if (!item || sportsState.answered) return;
  const lang = prefs.lang === 'en' ? 'en' : 'ka';
  const isRight = item.answer.every((id, i) => sportsState.splitPicks[i] === id);
  if (isRight) {
    sportsSession.ok += 1;
    completeSportChallenge(item);
  } else {
    sportsSession.wrong += 1;
    sportsState.answered = true;
    soundFX.playError();
    showToast(t('sportsWrongNextToast', item.slices.map((s) => s[lang]).join(' · ')));
    renderSportChallenge();
    sportsAutoNextTimer = setTimeout(() => {
      nextSportChallenge();
    }, 1500);
  }
}

function answerSportMcq(optIdx) {
  const item = getActiveSportItem();
  if (!item || sportsState.answered) return;
  const lang = prefs.lang === 'en' ? 'en' : 'ka';
  if (optIdx === item.answerIdx) {
    sportsSession.ok += 1;
    completeSportChallenge(item);
  } else {
    sportsSession.wrong += 1;
    sportsState.wrongOptIds.add(optIdx);
    sportsState.answered = true;
    soundFX.playError();
    showToast(t('sportsWrongNextToast', item.options[item.answerIdx][lang]));
    renderSportChallenge();
    sportsAutoNextTimer = setTimeout(() => {
      nextSportChallenge();
    }, 1150);
  }
}

function completeSportChallenge(item) {
  sportsState.answered = true;
  const already = (currentUser?.solvedSportIds || []).includes(item.id);
  const pts = already ? 0 : item.reward;

  if (!already) {
    currentUser = saveCurrentUser((u) => {
      const set = new Set(u.solvedSportIds || []);
      set.add(item.id);
      u.solvedSportIds = Array.from(set);
      u.points = (u.points || 0) + pts;
      u.totalEarned = (u.totalEarned || 0) + pts;
      return u;
    });
    soundFX.playWin();
    launchConfetti();
    showToast(t('sportsCorrectToast', pts));
    checkAndAwardAchievements();
    triggerOnlineSync();
  } else {
    soundFX.playWin();
    showToast(t('sportsAlreadySolved'));
  }
  renderSportChallenge();
}

function useSportHint() {
  const item = getActiveSportItem();
  if (!item || sportsState.answered || sportsState.hintUsed) return;
  if ((currentUser?.points || 0) < SPORT_HINT_PRICE) {
    soundFX.playError();
    showToast(t('notEnoughPoints', SPORT_HINT_PRICE));
    return;
  }
  currentUser = saveCurrentUser((u) => {
    u.points = Math.max(0, (u.points || 0) - SPORT_HINT_PRICE);
    return u;
  });
  sportsState.hintUsed = true;
  soundFX.playHintBuy();
  renderSportChallenge();
}

function nextSportChallenge() {
  resetSportRoundState(sportsState.idx + 1);
  renderSportChallenge();
}

// ---------- Synchronized Live 1v1 Duel Arena ----------
function stopLiveDuelTimers() {
  clearInterval(liveDuel.qTimerId);
  clearInterval(liveDuel.pollTimerId);
  clearTimeout(liveDuel.autoTimerId);
  liveDuel.qTimerId = null;
  liveDuel.pollTimerId = null;
  liveDuel.autoTimerId = null;
}

function setDuelView(view) {
  liveDuel.view = view;
  document.getElementById('duel-setup-view').classList.toggle('hidden', view !== 'setup');
  document.getElementById('duel-lobby-view').classList.toggle('hidden', view !== 'lobby');
  document.getElementById('duel-play-view').classList.toggle('hidden', view !== 'play');
  document.getElementById('duel-finish-view').classList.toggle('hidden', view !== 'finish');
}

function openDuelScreen(autoJoinCode = '', presetTopic = '') {
  stopActiveTimers();
  stopLiveDuelTimers();
  if (!currentUser) currentUser = loginAsGuest(prefs.lang);
  liveDuel = {
    ...liveDuel,
    topic: presetTopic || liveDuel.topic || 'mixed',
    solo: false,
    roomCode: '',
    roundNum: 1,
    usedRoomIds: [],
    seed: 0,
    playerId: getDuelPlayerId(currentUser.username),
    isHost: false,
    room: null,
    view: 'setup',
    deck: [],
    idx: 0,
    score: 0,
    correct: 0,
    splitPicks: [null, null, null],
    answered: false,
    wrongOptIds: new Set(),
    qTimeLeft: 20,
    countdownStarted: false,
    rewardGranted: false,
  };
  document.getElementById('duel-points').textContent = String(currentUser.points ?? 0);
  showScreen('duel');
  renderDuelSetup();
  if (autoJoinCode) {
    document.getElementById('tab-duel-join').click();
    document.getElementById('duel-join-code').value = autoJoinCode.toUpperCase();
    joinAndEnterDuelRoom(autoJoinCode);
  } else {
    document.getElementById('tab-duel-create').click();
  }
}

function renderDuelSetup() {
  setDuelView('setup');
  const lang = prefs.lang === 'en' ? 'en' : 'ka';

  const topicGrid = document.getElementById('duel-topic-grid');
  topicGrid.innerHTML = '';
  for (const tp of DUEL_TOPICS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `duel-topic-card${liveDuel.topic === tp.id ? ' selected' : ''}`;

    const ic = document.createElement('span');
    ic.className = 'duel-topic-icon';
    ic.textContent = tp.icon;

    const info = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'duel-topic-title';
    title.textContent = tp[lang];
    const desc = document.createElement('div');
    desc.className = 'duel-topic-desc';
    desc.textContent = lang === 'en' ? tp.descEn : tp.descKa;
    info.appendChild(title);
    info.appendChild(desc);

    btn.appendChild(ic);
    btn.appendChild(info);
    btn.addEventListener('click', () => {
      liveDuel.topic = tp.id;
      renderDuelSetup();
    });
    topicGrid.appendChild(btn);
  }

  const countRow = document.getElementById('duel-count-row');
  countRow.innerHTML = '';
  for (const cnt of DUEL_COUNTS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `duel-count-pill${liveDuel.count === cnt ? ' selected' : ''}`;
    btn.textContent = `${cnt} ❓`;
    btn.addEventListener('click', () => {
      liveDuel.count = cnt;
      renderDuelSetup();
    });
    countRow.appendChild(btn);
  }
}

function getTopicLabel(topicId) {
  const tp = DUEL_TOPICS.find((x) => x.id === topicId) || DUEL_TOPICS[0];
  return `${tp.icon} ${prefs.lang === 'en' ? tp.en : tp.ka}`;
}

async function createAndEnterDuelRoom() {
  const code = generateRoomCode();
  const seed = (Date.now() % 900000) + 100000;
  const pid = getDuelPlayerId(currentUser?.username);

  const res = await createDuelRoom({
    code,
    topic: liveDuel.topic,
    questionCount: liveDuel.count,
    seed,
    hostId: pid,
    hostName: currentUser?.displayName || 'Player 1',
    hostAvatar: currentUser?.avatar || '🎭',
  });

  if (!res.ok) {
    soundFX.playError();
    showToast(res.missingTable ? t('duelNeedSqlError') : (res.message || 'Error'));
    return;
  }

  liveDuel.solo = false;
  liveDuel.roomCode = code;
  liveDuel.roundNum = res.room.round_num || 1;
  liveDuel.usedRoomIds = [];
  liveDuel.seed = seed;
  liveDuel.playerId = pid;
  liveDuel.isHost = true;
  liveDuel.room = res.room;
  liveDuel.countdownStarted = false;
  renderDuelLobby();
  startDuelPolling();
}

async function joinAndEnterDuelRoom(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  const errEl = document.getElementById('duel-join-error');
  errEl.classList.add('hidden');
  if (code.length < 4) return;

  const pid = getDuelPlayerId(currentUser?.username);
  const res = await joinDuelRoom({
    code,
    guestId: pid,
    guestName: currentUser?.displayName || 'Player 2',
    guestAvatar: currentUser?.avatar || '🦊',
  });

  if (!res.ok) {
    soundFX.playError();
    errEl.textContent = res.missingTable ? t('duelNeedSqlError') : t('duelRoomNotFound');
    errEl.classList.remove('hidden');
    return;
  }

  liveDuel.solo = false;
  liveDuel.roomCode = code;
  liveDuel.roundNum = res.room.round_num || 1;
  liveDuel.usedRoomIds = [];
  liveDuel.seed = res.room.seed;
  liveDuel.topic = res.room.topic;
  liveDuel.count = res.room.question_count;
  liveDuel.playerId = pid;
  liveDuel.isHost = res.room.host_id === pid;
  liveDuel.room = res.room;
  liveDuel.countdownStarted = false;
  renderDuelLobby();
  startDuelPolling();
}

function startDuelPolling() {
  clearInterval(liveDuel.pollTimerId);
  liveDuel.pollTimerId = setInterval(async () => {
    if (activeScreen !== 'duel' || liveDuel.solo || !liveDuel.roomCode) {
      clearInterval(liveDuel.pollTimerId);
      return;
    }
    const res = await fetchDuelRoom(liveDuel.roomCode);
    if (!res.ok || !res.room) return;
    liveDuel.room = res.room;

    const incomingRound = res.room.round_num || 1;
    const isRematchTriggered =
      liveDuel.view === 'finish' &&
      (incomingRound > (liveDuel.roundNum || 1) || (res.room.status === 'waiting' && res.room.seed !== liveDuel.seed));

    if (isRematchTriggered) {
      liveDuel.roundNum = incomingRound;
      liveDuel.topic = res.room.topic;
      liveDuel.count = res.room.question_count;
      liveDuel.seed = res.room.seed;
      liveDuel.countdownStarted = false;
      liveDuel.rewardGranted = false;
      showToast(t('duelOpponentRematchToast'));
      renderDuelLobby();
      if (res.room.status === 'countdown' && !liveDuel.countdownStarted) {
        beginSyncedCountdown(res.room.start_at);
      }
      return;
    }

    if (liveDuel.view === 'lobby') {
      renderDuelLobby();
      if (res.room.status === 'countdown' && !liveDuel.countdownStarted) {
        beginSyncedCountdown(res.room.start_at);
      }
    } else if (liveDuel.view === 'play') {
      renderDuelScoreboard();
    } else if (liveDuel.view === 'finish') {
      renderDuelFinish();
    }
  }, 1200);
}

function renderDuelLobby() {
  setDuelView('lobby');
  const r = liveDuel.room;
  if (!r) return;

  const roundPill = document.getElementById('duel-round-badge');
  const rNum = r.round_num || liveDuel.roundNum || 1;
  roundPill.textContent = t('duelRoundLabel', rNum);
  roundPill.classList.toggle('hidden', rNum <= 1);

  document.getElementById('duel-room-code').textContent = r.code;
  document.getElementById('duel-lobby-meta').textContent = `${getTopicLabel(r.topic)} · ${r.question_count} ❓`;
  document.getElementById('duel-lobby-hint').textContent = t('duelWaitFriendHint');

  const hCard = document.getElementById('duel-host-card');
  hCard.classList.toggle('ready', Boolean(r.host_ready));
  document.getElementById('duel-host-avatar').textContent = r.host_avatar || '🎭';
  document.getElementById('duel-host-name').textContent = r.host_name || 'Host';
  document.getElementById('duel-host-status').textContent = r.host_ready ? t('duelStateReady') : t('duelStateWaiting');

  const gCard = document.getElementById('duel-guest-card');
  if (r.guest_id) {
    gCard.classList.toggle('ready', Boolean(r.guest_ready));
    document.getElementById('duel-guest-avatar').textContent = r.guest_avatar || '🦊';
    document.getElementById('duel-guest-name').textContent = r.guest_name || 'Player 2';
    document.getElementById('duel-guest-status').textContent = r.guest_ready ? t('duelStateReady') : t('duelStateWaiting');
  } else {
    gCard.classList.remove('ready');
    document.getElementById('duel-guest-avatar').textContent = '⏳';
    document.getElementById('duel-guest-name').textContent = t('duelWaitJoinName');
    document.getElementById('duel-guest-status').textContent = '—';
  }

  const myReady = liveDuel.isHost ? Boolean(r.host_ready) : Boolean(r.guest_ready);
  const readyBtn = document.getElementById('btn-duel-ready');
  readyBtn.textContent = myReady ? t('duelCancelReadyBtn') : t('duelReadyBtn');
  readyBtn.classList.toggle('hidden', r.status === 'countdown');
}

async function toggleDuelReady() {
  const r = liveDuel.room;
  if (!r || r.status === 'countdown') return;
  const curReady = liveDuel.isHost ? Boolean(r.host_ready) : Boolean(r.guest_ready);
  const res = await setDuelReady({ code: r.code, playerId: liveDuel.playerId, ready: !curReady });
  if (!res.ok) {
    showToast(res.message || 'Error');
    return;
  }
  liveDuel.room = res.room;
  soundFX.playKey();
  renderDuelLobby();
  if (res.room.status === 'countdown' && !liveDuel.countdownStarted) {
    beginSyncedCountdown(res.room.start_at);
  }
}

function beginSyncedCountdown(startAtIso) {
  liveDuel.countdownStarted = true;
  const box = document.getElementById('duel-countdown-box');
  box.classList.remove('hidden');
  document.getElementById('btn-duel-ready').classList.add('hidden');

  const targetMs = startAtIso ? Date.parse(startAtIso) : Date.now() + 3000;
  const tick = () => {
    const remSec = Math.ceil((targetMs - Date.now()) / 1000);
    if (remSec <= 0) {
      box.classList.add('hidden');
      startDuelMatch();
      return;
    }
    box.textContent = `${t('duelCountdownPrefix')} ${remSec}`;
    soundFX.playKey();
    setTimeout(tick, 350);
  };
  tick();
}

function startSoloDuelSprint() {
  liveDuel.solo = true;
  liveDuel.roomCode = '';
  liveDuel.roundNum = 1;
  liveDuel.seed = (Date.now() % 900000) + 100000;
  liveDuel.room = null;
  liveDuel.isHost = true;
  startDuelMatch();
}

function pruneExhaustedTopicSeen(topicId) {
  const keys = getTopicKeys(topicId);
  const seen = new Set(currentUser?.seenQuizIds || []);
  let unseen = 0;
  for (const k of keys) {
    if (!seen.has(k)) unseen += 1;
  }
  if (unseen < 5 && keys.length > 0) {
    const topicSet = new Set(keys);
    currentUser = saveCurrentUser((u) => {
      u.seenQuizIds = (u.seenQuizIds || []).filter((id) => !topicSet.has(id));
      return u;
    });
  }
}

function startDuelMatch() {
  if (liveDuel.solo) {
    pruneExhaustedTopicSeen(liveDuel.topic);
  }
  const excludeList = liveDuel.solo
    ? (currentUser?.seenQuizIds || [])
    : (liveDuel.usedRoomIds || []);

  liveDuel.deck = buildDuelDeck(
    liveDuel.topic,
    liveDuel.count,
    liveDuel.seed,
    ALL_LEVELS,
    SPORTS_CHALLENGES,
    excludeList
  );

  const deckKeys = liveDuel.deck.map((it) => it.deckId || it.id).filter(Boolean);
  if (liveDuel.solo && deckKeys.length > 0) {
    currentUser = recordSeenQuizIds(deckKeys) || currentUser;
  } else if (!liveDuel.solo && deckKeys.length > 0) {
    liveDuel.usedRoomIds = Array.from(new Set([...(liveDuel.usedRoomIds || []), ...deckKeys])).slice(-200);
  }

  liveDuel.idx = 0;
  liveDuel.score = 0;
  liveDuel.correct = 0;
  liveDuel.rewardGranted = false;
  liveDuel.matchStartMs = Date.now();
  setDuelView('play');
  loadDuelQuestion(0);
}

function loadDuelQuestion(idx) {
  clearInterval(liveDuel.qTimerId);
  clearTimeout(liveDuel.autoTimerId);
  if (idx >= liveDuel.deck.length) {
    finishDuelMatch();
    return;
  }
  liveDuel.idx = idx;
  liveDuel.splitPicks = [null, null, null];
  liveDuel.answered = false;
  liveDuel.wrongOptIds = new Set();
  liveDuel.qTimeLeft = 20;

  renderDuelScoreboard();
  renderDuelQuestion();

  liveDuel.qTimerId = setInterval(() => {
    if (activeScreen !== 'duel' || liveDuel.view !== 'play' || liveDuel.answered) {
      clearInterval(liveDuel.qTimerId);
      return;
    }
    if (isSupraPaused) return;
    liveDuel.qTimeLeft -= 1;
    const timerEl = document.getElementById('duel-q-timer');
    timerEl.textContent = `⏱️ ${Math.max(0, liveDuel.qTimeLeft)}წმ`;
    timerEl.classList.toggle('urgent', liveDuel.qTimeLeft <= 5);
    if (liveDuel.qTimeLeft <= 0) {
      clearInterval(liveDuel.qTimerId);
      liveDuel.answered = true;
      soundFX.playError();
      showToast(t('duelTimeoutToast'));
      renderDuelQuestion();
      pushDuelProgress(false);
      liveDuel.autoTimerId = setTimeout(() => loadDuelQuestion(liveDuel.idx + 1), 1000);
    }
  }, 1000);
}

function renderDuelScoreboard() {
  const total = Math.max(1, liveDuel.deck.length);
  document.getElementById('duel-me-label').textContent = `${currentUser?.avatar || '🎭'} ${currentUser?.displayName || 'შენ'}`;
  document.getElementById('duel-me-score').textContent = String(liveDuel.score);
  document.getElementById('duel-me-fill').style.width = `${Math.min(100, Math.round((liveDuel.idx / total) * 100))}%`;

  const oppWrap = document.getElementById('duel-opp-wrap');
  if (liveDuel.solo || !liveDuel.room) {
    oppWrap.classList.add('hidden');
  } else {
    oppWrap.classList.remove('hidden');
    const r = liveDuel.room;
    const oppName = liveDuel.isHost ? (r.guest_name || 'Opponent') : (r.host_name || 'Opponent');
    const oppAv = liveDuel.isHost ? (r.guest_avatar || '🦊') : (r.host_avatar || '🎭');
    const oppScore = liveDuel.isHost ? (r.guest_score || 0) : (r.host_score || 0);
    const oppProg = liveDuel.isHost ? (r.guest_progress || 0) : (r.host_progress || 0);
    document.getElementById('duel-opp-label').textContent = `${oppAv} ${oppName}`;
    document.getElementById('duel-opp-score').textContent = String(oppScore);
    document.getElementById('duel-opp-fill').style.width = `${Math.min(100, Math.round((oppProg / total) * 100))}%`;
  }
}

function pushDuelProgress(done = false) {
  if (liveDuel.solo || !liveDuel.roomCode) return;
  const elapsedSec = Math.max(1, Math.round((Date.now() - liveDuel.matchStartMs) / 1000));
  updateDuelProgress({
    code: liveDuel.roomCode,
    playerId: liveDuel.playerId,
    progress: done ? liveDuel.deck.length : liveDuel.idx + 1,
    score: liveDuel.score,
    correct: liveDuel.correct,
    done,
    timeSec: elapsedSec,
  }).then((res) => {
    if (res.ok && res.room) liveDuel.room = res.room;
  });
}

function renderDuelQuestion() {
  const item = liveDuel.deck[liveDuel.idx];
  if (!item) return;
  const lang = prefs.lang === 'en' ? 'en' : 'ka';

  document.getElementById('duel-q-num').textContent = `${liveDuel.idx + 1} / ${liveDuel.deck.length}`;
  const timerEl = document.getElementById('duel-q-timer');
  timerEl.textContent = `⏱️ ${Math.max(0, liveDuel.qTimeLeft)}წმ`;
  timerEl.classList.toggle('urgent', liveDuel.qTimeLeft <= 5);

  const stage = document.getElementById('duel-stage');
  stage.innerHTML = '';

  const promptEl = document.createElement('h3');
  promptEl.className = 'sports-prompt';
  promptEl.textContent = item.prompt[lang];
  stage.appendChild(promptEl);

  if (item.type === 'photo4') {
    const pair = document.createElement('div');
    pair.className = 'duel-photo-pair';
    [item.photo1, item.photo2].forEach((src, i) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = `Clue ${i + 1}`;
      pair.appendChild(img);
    });
    stage.appendChild(pair);
  } else if (item.type === 'career') {
    const track = document.createElement('div');
    track.className = 'career-track';
    item.clubs[lang].forEach((club, idx) => {
      const chip = document.createElement('span');
      chip.className = 'career-club-chip';
      chip.textContent = club;
      track.appendChild(chip);
      if (idx < item.clubs[lang].length - 1) {
        const arr = document.createElement('span');
        arr.className = 'career-arrow';
        arr.textContent = '→';
        track.appendChild(arr);
      }
    });
    stage.appendChild(track);
  } else if (item.type === 'stat') {
    const grid = document.createElement('div');
    grid.className = 'stat-grid';
    item.stats[lang].forEach((st) => {
      const card = document.createElement('div');
      card.className = 'stat-badge-card';
      card.textContent = st;
      grid.appendChild(card);
    });
    stage.appendChild(grid);
  } else if (item.type === 'split3') {
    const layout = document.createElement('div');
    layout.className = 'split3-layout';

    const frame = document.createElement('div');
    frame.className = 'split3-frame';
    item.slices.forEach((sl, pos) => {
      const sliceEl = document.createElement('div');
      sliceEl.className = 'split3-slice';
      sliceEl.dataset.pos = String(pos);
      const img = document.createElement('img');
      img.className = 'slice-img';
      img.src = sl.img;
      img.alt = `${pos + 1}`;
      const tag = document.createElement('span');
      tag.className = 'split3-slice-tag';
      tag.textContent = String(pos + 1);
      sliceEl.appendChild(img);
      sliceEl.appendChild(tag);
      frame.appendChild(sliceEl);
    });
    layout.appendChild(frame);

    const slotLabels = [t('splitSlice1'), t('splitSlice2'), t('splitSlice3')];
    const slotsCol = document.createElement('div');
    slotsCol.className = 'split3-slots-col';
    liveDuel.splitPicks.forEach((pickedId, pos) => {
      const slotBtn = document.createElement('button');
      slotBtn.type = 'button';
      slotBtn.className = 'split3-slot';
      const leftSpan = document.createElement('span');
      leftSpan.textContent = slotLabels[pos];
      const rightSpan = document.createElement('strong');
      if (pickedId) {
        const ch = item.choices.find((c) => c.id === pickedId);
        rightSpan.textContent = ch ? `${ch[lang]}${liveDuel.answered ? '' : ' ✕'}` : '';
        slotBtn.classList.add('filled');
        if (liveDuel.answered) {
          slotBtn.classList.add(pickedId === item.answer[pos] ? 'correct' : 'wrong');
        }
      } else {
        rightSpan.textContent = '—';
      }
      slotBtn.appendChild(leftSpan);
      slotBtn.appendChild(rightSpan);
      if (!liveDuel.answered && pickedId) {
        slotBtn.addEventListener('click', () => {
          liveDuel.splitPicks[pos] = null;
          soundFX.playDelete();
          renderDuelQuestion();
        });
      }
      slotsCol.appendChild(slotBtn);
    });
    layout.appendChild(slotsCol);

    if (!liveDuel.answered) {
      const choicesGrid = document.createElement('div');
      choicesGrid.className = 'split3-choices';
      const usedSet = new Set(liveDuel.splitPicks.filter(Boolean));
      for (const ch of item.choices) {
        const cBtn = document.createElement('button');
        cBtn.type = 'button';
        cBtn.className = `split3-choice${usedSet.has(ch.id) ? ' used' : ''}`;
        cBtn.textContent = ch[lang];
        cBtn.disabled = usedSet.has(ch.id);
        cBtn.addEventListener('click', () => {
          const empty = liveDuel.splitPicks.findIndex((p) => p === null);
          if (empty === -1) return;
          soundFX.playKey();
          liveDuel.splitPicks[empty] = ch.id;
          renderDuelQuestion();
        });
        choicesGrid.appendChild(cBtn);
      }
      layout.appendChild(choicesGrid);

      if (liveDuel.splitPicks.every(Boolean)) {
        const checkBtn = document.createElement('button');
        checkBtn.type = 'button';
        checkBtn.className = 'primary-btn full-width';
        checkBtn.textContent = t('splitCheckBtn');
        checkBtn.addEventListener('click', checkDuelSplit3);
        layout.appendChild(checkBtn);
      }
    }
    stage.appendChild(layout);
    return;
  }

  const optsGrid = document.createElement('div');
  optsGrid.className = 'sports-options-grid';
  item.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sports-opt';
    btn.textContent = opt[lang];
    if (liveDuel.wrongOptIds.has(idx)) {
      btn.classList.add('wrong');
      btn.disabled = true;
    }
    if (liveDuel.answered && idx === item.answerIdx) {
      btn.classList.add('correct');
    }
    if (liveDuel.answered) {
      btn.disabled = true;
    } else {
      btn.addEventListener('click', () => answerDuelMcq(idx));
    }
    optsGrid.appendChild(btn);
  });
  stage.appendChild(optsGrid);
}

function checkDuelSplit3() {
  const item = liveDuel.deck[liveDuel.idx];
  if (!item || liveDuel.answered) return;
  clearInterval(liveDuel.qTimerId);
  liveDuel.answered = true;
  const isRight = item.answer.every((id, i) => liveDuel.splitPicks[i] === id);
  if (isRight) {
    liveDuel.correct += 1;
    liveDuel.score += 35 + Math.max(0, Math.round(liveDuel.qTimeLeft * 0.5));
    soundFX.playWin();
  } else {
    soundFX.playError();
  }
  renderDuelScoreboard();
  renderDuelQuestion();
  pushDuelProgress(false);
  liveDuel.autoTimerId = setTimeout(() => loadDuelQuestion(liveDuel.idx + 1), 1200);
}

function answerDuelMcq(optIdx) {
  const item = liveDuel.deck[liveDuel.idx];
  if (!item || liveDuel.answered) return;
  clearInterval(liveDuel.qTimerId);
  liveDuel.answered = true;
  if (optIdx === item.answerIdx) {
    liveDuel.correct += 1;
    liveDuel.score += 20 + Math.max(0, Math.round(liveDuel.qTimeLeft * 0.5));
    soundFX.playWin();
  } else {
    liveDuel.wrongOptIds.add(optIdx);
    soundFX.playError();
  }
  renderDuelScoreboard();
  renderDuelQuestion();
  pushDuelProgress(false);
  liveDuel.autoTimerId = setTimeout(() => loadDuelQuestion(liveDuel.idx + 1), 850);
}

function finishDuelMatch() {
  clearInterval(liveDuel.qTimerId);
  clearTimeout(liveDuel.autoTimerId);
  setDuelView('finish');
  if (!liveDuel.solo && liveDuel.roomCode) {
    pushDuelProgress(true);
  }
  renderDuelFinish();
}

function populateRematchControls() {
  const sel = document.getElementById('duel-rematch-topic');
  const btn = document.getElementById('btn-duel-rematch');
  if (!sel || !btn) return;
  const lang = prefs.lang === 'en' ? 'en' : 'ka';
  const curVal = sel.dataset.roomTopic === liveDuel.topic ? sel.value : liveDuel.topic;
  sel.innerHTML = '';
  for (const tp of DUEL_TOPICS) {
    const opt = document.createElement('option');
    opt.value = tp.id;
    opt.textContent = `${tp.icon} ${tp[lang]}`;
    sel.appendChild(opt);
  }
  sel.value = curVal || liveDuel.topic || 'mixed';
  sel.dataset.roomTopic = liveDuel.topic;
  btn.textContent = liveDuel.solo ? t('duelSoloAgainBtn') : t('duelRematchBtn');
}

async function requestDuelRematch() {
  const sel = document.getElementById('duel-rematch-topic');
  const nextTopic = sel?.value || liveDuel.topic || 'mixed';
  const freshSeed = (Date.now() % 900000) + 100000;

  if (liveDuel.solo || !liveDuel.roomCode) {
    liveDuel.topic = nextTopic;
    liveDuel.seed = freshSeed;
    startDuelMatch();
    return;
  }

  const btn = document.getElementById('btn-duel-rematch');
  if (btn) btn.disabled = true;
  const res = await rematchDuelRoom({
    code: liveDuel.roomCode,
    playerId: liveDuel.playerId,
    topic: nextTopic,
    questionCount: liveDuel.count,
    seed: freshSeed,
  });
  if (btn) btn.disabled = false;

  if (!res.ok) {
    soundFX.playError();
    showToast(res.missingTable ? t('duelRematchNeedSql') : (res.message || 'Error'));
    return;
  }

  liveDuel.room = res.room;
  liveDuel.roundNum = res.room.round_num || (liveDuel.roundNum || 1) + 1;
  liveDuel.topic = res.room.topic;
  liveDuel.count = res.room.question_count;
  liveDuel.seed = res.room.seed;
  liveDuel.countdownStarted = false;
  liveDuel.rewardGranted = false;
  renderDuelLobby();
  startDuelPolling();
}

function renderDuelFinish() {
  const myAv = currentUser?.avatar || '🎭';
  const myName = currentUser?.displayName || 'შენ';
  const elapsedSec = Math.max(1, Math.round((Date.now() - liveDuel.matchStartMs) / 1000));

  document.getElementById('duel-fin-me-av').textContent = myAv;
  document.getElementById('duel-fin-me-name').textContent = myName;
  document.getElementById('duel-fin-me-score').textContent = String(liveDuel.score);
  document.getElementById('duel-fin-me-meta').textContent = `${liveDuel.correct}/${liveDuel.deck.length} · ${elapsedSec}წმ`;

  const oppCard = document.getElementById('duel-fin-opp-card');
  const rewardBox = document.getElementById('duel-final-reward');
  populateRematchControls();

  if (liveDuel.solo || !liveDuel.room) {
    oppCard.classList.add('hidden');
    document.getElementById('duel-final-headline').textContent = t('duelFinalSolo');
    document.getElementById('duel-final-sub').textContent = getTopicLabel(liveDuel.topic);
    const pts = Math.max(10, Math.round(liveDuel.correct * 2.5));
    if (!liveDuel.rewardGranted) {
      liveDuel.rewardGranted = true;
      currentUser = saveCurrentUser((u) => {
        u.points = (u.points || 0) + pts;
        u.totalEarned = (u.totalEarned || 0) + pts;
        return u;
      });
      document.getElementById('duel-points').textContent = String(currentUser.points);
      soundFX.playWin();
      triggerOnlineSync();
    }
    rewardBox.textContent = `+${pts} ⭐`;
    return;
  }

  oppCard.classList.remove('hidden');
  const r = liveDuel.room;
  const oppName = liveDuel.isHost ? (r.guest_name || 'Opponent') : (r.host_name || 'Opponent');
  const oppAv = liveDuel.isHost ? (r.guest_avatar || '🦊') : (r.host_avatar || '🎭');
  const oppScore = liveDuel.isHost ? (r.guest_score || 0) : (r.host_score || 0);
  const oppCorrect = liveDuel.isHost ? (r.guest_correct || 0) : (r.host_correct || 0);
  const oppDone = liveDuel.isHost ? Boolean(r.guest_done) : Boolean(r.host_done);
  const oppTime = liveDuel.isHost ? (r.guest_time_sec || 0) : (r.host_time_sec || 0);

  document.getElementById('duel-fin-opp-av').textContent = oppAv;
  document.getElementById('duel-fin-opp-name').textContent = oppName;
  document.getElementById('duel-fin-opp-score').textContent = oppDone ? String(oppScore) : '...';
  document.getElementById('duel-fin-opp-meta').textContent = oppDone
    ? `${oppCorrect}/${r.question_count} · ${oppTime}წმ`
    : t('duelStateWaiting');

  document.getElementById('duel-final-sub').textContent = getTopicLabel(r.topic);

  if (!oppDone) {
    document.getElementById('duel-final-headline').textContent = t('duelWaitOpponentFin');
    rewardBox.textContent = '⏳ ...';
    return;
  }

  let pts = 15;
  if (liveDuel.score > oppScore) {
    document.getElementById('duel-final-headline').textContent = t('duelFinalWin');
    pts = 40;
  } else if (liveDuel.score < oppScore) {
    document.getElementById('duel-final-headline').textContent = t('duelFinalLose');
    pts = 15;
  } else {
    document.getElementById('duel-final-headline').textContent = t('duelFinalTie');
    pts = 25;
  }

  if (!liveDuel.rewardGranted) {
    liveDuel.rewardGranted = true;
    currentUser = saveCurrentUser((u) => {
      u.points = (u.points || 0) + pts;
      u.totalEarned = (u.totalEarned || 0) + pts;
      u.challengesCompleted = (u.challengesCompleted || 0) + 1;
      return u;
    });
    document.getElementById('duel-points').textContent = String(currentUser.points);
    if (liveDuel.score >= oppScore) {
      soundFX.playWin();
      launchConfetti();
    }
    checkAndAwardAchievements();
    triggerOnlineSync();
  }
  rewardBox.textContent = `+${pts} ⭐`;
}

function bindAuthFormGroup({
  tabLoginId,
  tabRegId,
  formLoginId,
  formRegId,
  formResetId,
  errId,
  loginUserId,
  loginPassId,
  regUserId,
  regDisplayId,
  regPassId,
  forgotBtnId,
  backLoginBtnId,
  resetUserId,
  resetPassId,
  savedAccountsId,
  guestBtnId,
}) {
  const tabLogin = document.getElementById(tabLoginId);
  const tabReg = document.getElementById(tabRegId);
  const formLogin = document.getElementById(formLoginId);
  const formReg = document.getElementById(formRegId);
  const formReset = document.getElementById(formResetId);
  const errEl = document.getElementById(errId);
  const savedEl = document.getElementById(savedAccountsId);

  const showLoginTab = () => {
    tabLogin.classList.add('active');
    tabReg.classList.remove('active');
    formLogin.classList.remove('hidden');
    formReg.classList.add('hidden');
    formReset.classList.add('hidden');
    errEl.classList.add('hidden');
    renderWelcomeSavedLoginChips();
  };

  tabLogin.addEventListener('click', showLoginTab);
  tabReg.addEventListener('click', () => {
    tabReg.classList.add('active');
    tabLogin.classList.remove('active');
    formReg.classList.remove('hidden');
    formLogin.classList.add('hidden');
    formReset.classList.add('hidden');
    errEl.classList.add('hidden');
  });

  document.getElementById(forgotBtnId).addEventListener('click', () => {
    formLogin.classList.add('hidden');
    formReg.classList.add('hidden');
    formReset.classList.remove('hidden');
    errEl.classList.add('hidden');

    const typedUser = document.getElementById(loginUserId).value.trim();
    const resetInput = document.getElementById(resetUserId);
    if (typedUser) resetInput.value = typedUser;

    const accounts = getLocalAccounts();
    savedEl.innerHTML = '';
    if (accounts.length > 0) {
      const lbl = document.createElement('span');
      lbl.className = 'saved-accounts-lbl';
      lbl.textContent = t('savedAccountsLabel');
      savedEl.appendChild(lbl);
      for (const acc of accounts) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'saved-account-chip';
        chip.textContent = `${acc.avatar} ${acc.username}`;
        chip.addEventListener('click', () => {
          resetInput.value = acc.username;
          document.getElementById(resetPassId).focus();
        });
        savedEl.appendChild(chip);
      }
      savedEl.classList.remove('hidden');
      if (!resetInput.value && accounts.length === 1) {
        resetInput.value = accounts[0].username;
      }
    } else {
      savedEl.classList.add('hidden');
    }
  });

  document.getElementById(backLoginBtnId).addEventListener('click', showLoginTab);

  formLogin.addEventListener('submit', async (e) => {
    e.preventDefault();
    errEl.classList.add('hidden');
    const res = await loginUser({
      username: document.getElementById(loginUserId).value,
      password: document.getElementById(loginPassId).value,
    });
    if (!res.ok) {
      errEl.textContent = t(res.error);
      errEl.classList.remove('hidden');
      soundFX.playError();
      return;
    }
    enterHomeAfterAuth(res.user);
  });

  formReg.addEventListener('submit', async (e) => {
    e.preventDefault();
    errEl.classList.add('hidden');
    const res = await registerUser({
      username: document.getElementById(regUserId).value,
      displayName: document.getElementById(regDisplayId).value,
      avatar: selectedAvatar,
      password: document.getElementById(regPassId).value,
    });
    if (!res.ok) {
      errEl.textContent = t(res.error);
      errEl.classList.remove('hidden');
      soundFX.playError();
      return;
    }
    soundFX.playWin();
    enterHomeAfterAuth(res.user);
  });

  formReset.addEventListener('submit', async (e) => {
    e.preventDefault();
    errEl.classList.add('hidden');
    const res = await resetLocalPassword({
      username: document.getElementById(resetUserId).value,
      newPassword: document.getElementById(resetPassId).value,
    });
    if (!res.ok) {
      errEl.textContent = t(res.error);
      errEl.classList.remove('hidden');
      soundFX.playError();
      return;
    }
    document.getElementById(resetPassId).value = '';
    soundFX.playWin();
    showToast(t('toastPassReset'));
    enterHomeAfterAuth(res.user);
  });

  document.getElementById(guestBtnId).addEventListener('click', () => {
    enterHomeAfterAuth(loginAsGuest(prefs.lang));
  });

  return showLoginTab;
}

function wireEvents() {
  document.getElementById('btn-profile').addEventListener('click', () => openModal('auth'));
  document.getElementById('btn-points-info').addEventListener('click', () => openModal('shop'));
  document.getElementById('btn-shop').addEventListener('click', () => openModal('shop'));
  document.getElementById('btn-records').addEventListener('click', () => openModal('records'));
  document.getElementById('btn-open-levels').addEventListener('click', () => {
    if (gameMode === 'pack') openModal('packs');
    else openModal('levels');
  });
  document.getElementById('btn-settings').addEventListener('click', () => openModal('settings'));
  document.getElementById('btn-help').addEventListener('click', () => openModal('help'));
  document.getElementById('btn-bonus-quiz').addEventListener('click', () => openModal('bonus'));
  document.getElementById('btn-bonus-next').addEventListener('click', () => renderBonusModal());
  document.getElementById('btn-install').addEventListener('click', () => openModal('install'));

  // Home Hub & Screen Navigation
  const goHome = () => {
    stopActiveTimers();
    renderHomeHub();
    showScreen('home');
  };
  document.getElementById('btn-game-home').addEventListener('click', goHome);
  document.getElementById('btn-sports-home').addEventListener('click', goHome);

  document.getElementById('btn-home-profile').addEventListener('click', () => openModal('auth'));
  document.getElementById('btn-home-points').addEventListener('click', () => openModal('shop'));
  document.getElementById('btn-home-bonus').addEventListener('click', () => openModal('bonus'));
  document.getElementById('btn-home-help').addEventListener('click', () => openModal('help'));
  document.getElementById('btn-home-settings').addEventListener('click', () => openModal('settings'));

  document.getElementById('btn-home-continue').addEventListener('click', () => {
    startCampaignLevel(currentUser?.currentLevelIdx || 0);
  });
  document.getElementById('card-home-sports').addEventListener('click', startSportsArena);
  document.getElementById('card-home-movies').addEventListener('click', () => openDuelScreen('', 'movies'));
  document.getElementById('card-home-daily').addEventListener('click', () => openModal('daily'));
  document.getElementById('card-home-blitz').addEventListener('click', startBlitzMode);
  document.getElementById('card-home-packs').addEventListener('click', () => openModal('packs'));
  document.getElementById('card-home-duel').addEventListener('click', () => openDuelScreen());
  document.getElementById('btn-home-shop').addEventListener('click', () => openModal('shop'));
  document.getElementById('btn-home-records').addEventListener('click', () => openModal('records'));
  document.getElementById('btn-home-install').addEventListener('click', () => openModal('install'));

  // Sports Arena actions
  document.getElementById('btn-sports-hint').addEventListener('click', useSportHint);
  document.getElementById('btn-sports-next').addEventListener('click', nextSportChallenge);

  // Live 1v1 Duel actions
  document.getElementById('btn-duel-home').addEventListener('click', goHome);
  document.getElementById('btn-duel-go-home').addEventListener('click', goHome);
  document.getElementById('btn-duel-new-match').addEventListener('click', () => openDuelScreen());
  document.getElementById('btn-duel-rematch').addEventListener('click', requestDuelRematch);
  document.getElementById('tab-duel-create').addEventListener('click', () => {
    document.getElementById('tab-duel-create').classList.add('active');
    document.getElementById('tab-duel-join').classList.remove('active');
    document.getElementById('duel-create-pane').classList.remove('hidden');
    document.getElementById('duel-join-pane').classList.add('hidden');
  });
  document.getElementById('tab-duel-join').addEventListener('click', () => {
    document.getElementById('tab-duel-join').classList.add('active');
    document.getElementById('tab-duel-create').classList.remove('active');
    document.getElementById('duel-join-pane').classList.remove('hidden');
    document.getElementById('duel-create-pane').classList.add('hidden');
    document.getElementById('duel-join-error').classList.add('hidden');
  });
  document.getElementById('btn-duel-create-room').addEventListener('click', createAndEnterDuelRoom);
  document.getElementById('btn-duel-solo').addEventListener('click', startSoloDuelSprint);
  document.getElementById('duel-join-pane').addEventListener('submit', (e) => {
    e.preventDefault();
    joinAndEnterDuelRoom(document.getElementById('duel-join-code').value);
  });
  document.getElementById('btn-duel-ready').addEventListener('click', toggleDuelReady);
  document.getElementById('btn-duel-share-room').addEventListener('click', async () => {
    if (!liveDuel.roomCode) return;
    const base = `${window.location.origin}${window.location.pathname}`;
    const url = `${base}?room=${encodeURIComponent(liveDuel.roomCode)}`;
    if (navigator.share) {
      try {
        await navigator.share({ url, text: `${t('duelScreenTitle')} · ${liveDuel.roomCode}` });
        return;
      } catch {
        // Fallback
      }
    }
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Ignore
    }
    showToast(t('duelRoomLinkCopied'));
  });

  document.getElementById('btn-play-daily').addEventListener('click', () => {
    closeModals();
    startDailyChallenge();
  });

  document.getElementById('btn-timed-skip').addEventListener('click', skipTimedWord);
  document.getElementById('btn-blitz-again').addEventListener('click', () => {
    closeModals();
    startBlitzMode();
  });
  document.getElementById('btn-blitz-back').addEventListener('click', () => {
    closeModals();
    goHome();
  });

  // 1v1 Duel
  document.getElementById('btn-duel').addEventListener('click', () => openDuelScreen());
  document.getElementById('btn-duel-start').addEventListener('click', () => {
    closeModals();
    startFriendDuel(duelState.incoming?.seed || null);
  });
  document.getElementById('btn-duel-back').addEventListener('click', () => {
    closeModals();
    goHome();
  });
  document.getElementById('btn-duel-copy').addEventListener('click', async () => {
    if (!duelState.shareUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({ url: duelState.shareUrl, text: t('duelTitle') });
        return;
      } catch {
        // Fallback
      }
    }
    try {
      await navigator.clipboard.writeText(duelState.shareUrl);
    } catch {
      // Ignore
    }
    showToast(t('duelLinkCopied'));
  });

  // Leaderboard Tabs
  document.getElementById('tab-lb-global').addEventListener('click', () => {
    activeLbTab = 'global';
    renderRecordsModal();
  });
  document.getElementById('tab-lb-local').addEventListener('click', () => {
    activeLbTab = 'local';
    renderRecordsModal();
  });

  // Shop Tabs
  const shopTabs = ['themes', 'avatars', 'medals'];
  shopTabs.forEach((tab) => {
    document.getElementById(`tab-shop-${tab}`).addEventListener('click', () => {
      shopTabs.forEach((other) => {
        document.getElementById(`tab-shop-${other}`).classList.toggle('active', other === tab);
        document.getElementById(`shop-panel-${other}`).classList.toggle('hidden', other !== tab);
      });
    });
  });

  const toggleLanguage = () => {
    prefs.lang = prefs.lang === 'ka' ? 'en' : 'ka';
    savePrefs();
    renderAll();
  };
  document.getElementById('btn-lang').addEventListener('click', toggleLanguage);
  document.getElementById('btn-home-lang').addEventListener('click', toggleLanguage);
  document.getElementById('btn-welcome-lang').addEventListener('click', toggleLanguage);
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
    openZoomModal(activeLevel.photo1, t('photo1Label'));
  });
  document.getElementById('photo-card-2').addEventListener('click', () => {
    openZoomModal(activeLevel.photo2, t('photo2Label'));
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
    if (gameMode === 'pack' && activePack) {
      startPackLevel(activePack.id, activePackIdx + 1);
    } else {
      startCampaignLevel(Math.min(LEVELS.length - 1, activeLevelIdx + 1));
    }
  });

  document.getElementById('btn-share-win').addEventListener('click', async () => {
    const text = t('shareWinText', activeLevel.id, activeLevel.word, currentUser?.totalEarned || 0);
    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch {
        // Fallback
      }
    }
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore
    }
    showToast(t('toastCopied'));
  });

  // Auth forms (Unified on Welcome Screen #screen-auth)
  const resetWelcomeAuthTab = bindAuthFormGroup({
    tabLoginId: 'welcome-tab-login',
    tabRegId: 'welcome-tab-register',
    formLoginId: 'welcome-form-login',
    formRegId: 'welcome-form-register',
    formResetId: 'welcome-form-reset',
    errId: 'welcome-auth-error',
    loginUserId: 'welcome-login-username',
    loginPassId: 'welcome-login-password',
    regUserId: 'welcome-reg-username',
    regDisplayId: 'welcome-reg-display',
    regPassId: 'welcome-reg-password',
    forgotBtnId: 'btn-w-forgot-pass',
    backLoginBtnId: 'btn-w-back-login',
    resetUserId: 'welcome-reset-username',
    resetPassId: 'welcome-reset-password',
    savedAccountsId: 'welcome-saved-accounts',
    guestBtnId: 'btn-welcome-guest',
  });

  // Password show/hide toggles
  document.querySelectorAll('[data-toggle-pass]').forEach((eyeBtn) => {
    eyeBtn.addEventListener('click', () => {
      const targetId = eyeBtn.getAttribute('data-toggle-pass');
      const input = document.getElementById(targetId);
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      eyeBtn.textContent = show ? '🙈' : '👁️';
    });
  });

  document.getElementById('btn-auth-back').addEventListener('click', () => {
    if (currentUser) {
      renderHomeHub();
      showScreen('home');
    }
  });

  document.getElementById('btn-switch-account').addEventListener('click', () => {
    closeModals();
    resetWelcomeAuthTab();
    showScreen('auth');
  });

  document.getElementById('btn-guest-open-auth').addEventListener('click', () => {
    closeModals();
    resetWelcomeAuthTab();
    showScreen('auth');
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    logoutUser();
    currentUser = null;
    closeModals();
    resetWelcomeAuthTab();
    applyPrefsAndTranslations();
    showScreen('auth');
  });

  // Modal close
  backdropEl.addEventListener('click', (e) => {
    if (e.target === backdropEl || e.target.closest('[data-close]')) {
      closeModals();
    }
  });

  // Physical Keyboard support
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdropEl.classList.contains('hidden')) {
      closeModals();
      return;
    }
    if (!backdropEl.classList.contains('hidden')) return;
    if (activeScreen !== 'game') return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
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

  window.addEventListener('resize', () => renderSlots());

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

function maybeStartSupraPause() {
  const SUPRA_KEY = 'sityvis_kona_supra_alarm_v18';
  const SUPRA_EXPIRES_MS = Date.parse('2026-12-17T18:45:00Z');
  try {
    if (Date.now() > SUPRA_EXPIRES_MS) return;
    if (localStorage.getItem(SUPRA_KEY) === '1') return;
    localStorage.setItem(SUPRA_KEY, '1');
  } catch {
    return;
  }
  const overlay = document.getElementById('supra-pause-overlay');
  const timerEl = document.getElementById('supra-pause-timer');
  if (!overlay || !timerEl) return;

  isSupraPaused = true;
  let left = 30;
  timerEl.textContent = `⏳ ${left}წმ`;
  overlay.classList.remove('hidden');

  const triggerAlarmSignals = () => {
    soundFX.playAlarmSiren();
    if (navigator.vibrate) {
      try { navigator.vibrate([350, 120, 350, 120, 500]); } catch {}
    }
  };
  triggerAlarmSignals();
  overlay.addEventListener('pointerdown', triggerAlarmSignals);

  const sirenInterval = setInterval(triggerAlarmSignals, 1800);
  const id = setInterval(() => {
    left -= 1;
    if (left <= 0) {
      clearInterval(id);
      clearInterval(sirenInterval);
      overlay.removeEventListener('pointerdown', triggerAlarmSignals);
      isSupraPaused = false;
      overlay.classList.add('hidden');
      return;
    }
    timerEl.textContent = `⏳ ${left}წმ`;
  }, 1000);
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js?v=18')
        .then((reg) => {
          reg.update().catch(() => {});
          document.addEventListener('visibilitychange', () => {
            if (!document.hidden) reg.update().catch(() => {});
          });
        })
        .catch(() => {});
    });
  }
}

// Initialize app & check incoming 1v1 challenge link or ?room=CODE
wireEvents();
registerServiceWorker();
applyPrefsAndTranslations();
maybeStartSupraPause();

const urlParams = new URLSearchParams(window.location.search);
const incomingSeed = Number(urlParams.get('c'));
const incomingRoom = (urlParams.get('room') || '').trim().toUpperCase();

if (!currentUser) {
  if (incomingRoom) {
    pendingDuelRoomCode = incomingRoom;
    showScreen('auth');
  } else if (incomingSeed) {
    currentUser = loginAsGuest(prefs.lang);
    startCampaignLevel(currentUser.currentLevelIdx || 0);
    openDuelModal({
      seed: incomingSeed,
      from: urlParams.get('from') || 'Friend',
      solved: Number(urlParams.get('s') || 0),
      time: Number(urlParams.get('t') || 0),
    });
  } else {
    showScreen('auth');
  }
} else {
  triggerOnlineSync();
  if (incomingRoom) {
    openDuelScreen(incomingRoom);
  } else if (incomingSeed) {
    startCampaignLevel(currentUser.currentLevelIdx || 0);
    openDuelModal({
      seed: incomingSeed,
      from: urlParams.get('from') || 'Friend',
      solved: Number(urlParams.get('s') || 0),
      time: Number(urlParams.get('t') || 0),
    });
  } else {
    renderHomeHub();
    showScreen('home');
  }
}
