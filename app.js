import {
  SOLUTION_WORDS,
  EXTRA_VALID_WORDS,
  GEORGIAN_VOWELS,
  GEORGIAN_ALPHABET_REGEX,
} from './words-ka.js';
import { TRANSLATIONS, LATIN_HINTS, KEY_TO_GEORGIAN } from './i18n.js';
import { soundFX } from './sound.js';

const STORAGE_KEY = 'sityvis_kona_state_v1';
const MAX_ROWS = 6;
const WORD_LENGTH = 5;

const KEYBOARD_ROWS = [
  ['ქ', 'წ', 'ე', 'რ', 'ტ', 'ყ', 'უ', 'ი', 'ო', 'პ'],
  ['ა', 'ს', 'დ', 'ფ', 'გ', 'ჰ', 'ჯ', 'კ', 'ლ'],
  ['ზ', 'ხ', 'ც', 'ვ', 'ბ', 'ნ', 'მ'],
  ['ENTER', 'ჭ', 'ღ', 'თ', 'შ', 'ჟ', 'ძ', 'ჩ', 'BACK'],
];

const VALID_WORD_SET = new Set([
  ...SOLUTION_WORDS.map((item) => item.word),
  ...EXTRA_VALID_WORDS,
]);

const STATUS_PRIORITY = {
  unused: 0,
  absent: 1,
  present: 2,
  correct: 3,
};

// Deterministic shuffled order for daily puzzles so words aren't grouped by topic
function buildDailyOrder(length) {
  const arr = Array.from({ length }, (_, i) => i);
  let seed = 20260101;
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const DAILY_ORDER = buildDailyOrder(SOLUTION_WORDS.length);

function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDailyIndex(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const utcDay = Date.UTC(y, m - 1, d);
  const epochDay = Date.UTC(2026, 0, 1);
  const diffDays = Math.floor((utcDay - epochDay) / 86400000);
  const puzzleNumber = Math.max(1, diffDays + 1);
  const idx = DAILY_ORDER[((diffDays % DAILY_ORDER.length) + DAILY_ORDER.length) % DAILY_ORDER.length];
  return { puzzleNumber, entry: SOLUTION_WORDS[idx] };
}

function getYesterdayStr(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d - 1);
  return getLocalDateStr(dt);
}

function defaultStats() {
  return {
    played: 0,
    won: 0,
    curStreak: 0,
    maxStreak: 0,
    dist: [0, 0, 0, 0, 0, 0],
    lastWinDate: null,
  };
}

function pickRandomEndlessIndex(excludeIndices = []) {
  const excluded = new Set(excludeIndices);
  const candidates = [];
  for (let i = 0; i < SOLUTION_WORDS.length; i++) {
    if (!excluded.has(i)) candidates.push(i);
  }
  const pool = candidates.length > 0 ? candidates : Array.from({ length: SOLUTION_WORDS.length }, (_, i) => i);
  return pool[Math.floor(Math.random() * pool.length)];
}

function loadState() {
  const today = getLocalDateStr();
  let saved = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw);
  } catch {
    saved = null;
  }

  const settings = {
    lang: saved?.settings?.lang === 'en' ? 'en' : 'ka',
    theme: saved?.settings?.theme === 'light' ? 'light' : 'dark',
    contrast: saved?.settings?.contrast === 'high' ? 'high' : 'normal',
    sound: saved?.settings?.sound !== false,
    hardMode: Boolean(saved?.settings?.hardMode),
    showHints: saved?.settings?.showHints !== false,
    strictDict: Boolean(saved?.settings?.strictDict),
  };

  const dailyStats = { ...defaultStats(), ...(saved?.dailyStats || {}) };
  const endlessStats = { ...defaultStats(), ...(saved?.endlessStats || {}) };

  let daily = saved?.daily;
  if (!daily || daily.date !== today) {
    daily = {
      date: today,
      guesses: [],
      evaluations: [],
      status: 'playing', // 'playing' | 'won' | 'lost'
    };
  }

  let endless = saved?.endless;
  if (!endless || typeof endless.wordIdx !== 'number' || !SOLUTION_WORDS[endless.wordIdx]) {
    endless = {
      wordIdx: pickRandomEndlessIndex(),
      recentIndices: [],
      guesses: [],
      evaluations: [],
      status: 'playing',
      hintUsed: false,
      hintPos: null,
    };
  }

  return {
    mode: saved?.mode === 'endless' ? 'endless' : 'daily',
    hasSeenHelp: Boolean(saved?.hasSeenHelp),
    settings,
    dailyStats,
    endlessStats,
    daily,
    endless,
  };
}

let state = loadState();
let currentGuess = '';
let isAnimating = false;
let deferredInstallPrompt = null;
let countdownTimerId = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function t(key, ...args) {
  const dict = TRANSLATIONS[state.settings.lang] || TRANSLATIONS.ka;
  const val = dict[key];
  return typeof val === 'function' ? val(...args) : val;
}

function getActiveRound() {
  if (state.mode === 'daily') {
    const today = getLocalDateStr();
    if (state.daily.date !== today) {
      state.daily = {
        date: today,
        guesses: [],
        evaluations: [],
        status: 'playing',
      };
      currentGuess = '';
      saveState();
    }
    const { puzzleNumber, entry } = getDailyIndex(state.daily.date);
    return {
      round: state.daily,
      stats: state.dailyStats,
      targetEntry: entry,
      puzzleNumber,
    };
  }
  return {
    round: state.endless,
    stats: state.endlessStats,
    targetEntry: SOLUTION_WORDS[state.endless.wordIdx],
    puzzleNumber: null,
  };
}

// Two-pass exact Wordle evaluation
function evaluateGuess(guess, target) {
  const result = Array(WORD_LENGTH).fill('absent');
  const remaining = {};

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === target[i]) {
      result[i] = 'correct';
    } else {
      remaining[target[i]] = (remaining[target[i]] || 0) + 1;
    }
  }

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === 'correct') continue;
    const ch = guess[i];
    if (remaining[ch] > 0) {
      result[i] = 'present';
      remaining[ch] -= 1;
    }
  }

  return result;
}

function computeKeyStates(round) {
  const map = {};
  for (let r = 0; r < round.guesses.length; r++) {
    const g = round.guesses[r];
    const ev = round.evaluations[r];
    for (let c = 0; c < WORD_LENGTH; c++) {
      const ch = g[c];
      const st = ev[c];
      const cur = map[ch] || 'unused';
      if (STATUS_PRIORITY[st] > STATUS_PRIORITY[cur]) {
        map[ch] = st;
      }
    }
  }
  return map;
}

// DOM Elements
const boardEl = document.getElementById('board');
const keyboardEl = document.getElementById('keyboard');
const toastContainer = document.getElementById('toast-container');
const modalBackdrop = document.getElementById('modal-backdrop');

function showToast(message, duration = 2100) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 220);
  }, duration);
}

function buildBoardDOM() {
  boardEl.innerHTML = '';
  for (let r = 0; r < MAX_ROWS; r++) {
    const rowEl = document.createElement('div');
    rowEl.className = 'board-row';
    rowEl.dataset.row = String(r);
    for (let c = 0; c < WORD_LENGTH; c++) {
      const tileEl = document.createElement('div');
      tileEl.className = 'tile';
      tileEl.dataset.row = String(r);
      tileEl.dataset.col = String(c);
      rowEl.appendChild(tileEl);
    }
    boardEl.appendChild(rowEl);
  }
}

function buildKeyboardDOM() {
  keyboardEl.innerHTML = '';
  for (const row of KEYBOARD_ROWS) {
    const rowEl = document.createElement('div');
    rowEl.className = 'kb-row';
    for (const key of row) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kb-key';
      btn.dataset.key = key;

      if (key === 'ENTER') {
        btn.classList.add('wide', 'enter-key');
        btn.textContent = '↵';
        btn.setAttribute('aria-label', 'Enter');
      } else if (key === 'BACK') {
        btn.classList.add('wide');
        btn.textContent = '⌫';
        btn.setAttribute('aria-label', 'Backspace');
      } else {
        const letterSpan = document.createElement('span');
        letterSpan.textContent = key;
        btn.appendChild(letterSpan);

        const hintSpan = document.createElement('span');
        hintSpan.className = 'kb-hint';
        hintSpan.textContent = LATIN_HINTS[key] || '';
        btn.appendChild(hintSpan);
      }

      btn.addEventListener('click', () => handleInput(key));
      rowEl.appendChild(btn);
    }
    keyboardEl.appendChild(rowEl);
  }
}

function renderBoard() {
  const { round, targetEntry } = getActiveRound();
  const activeRowIdx = round.guesses.length;

  for (let r = 0; r < MAX_ROWS; r++) {
    const rowEl = boardEl.children[r];
    rowEl.classList.remove('shake');

    for (let c = 0; c < WORD_LENGTH; c++) {
      const tile = rowEl.children[c];
      tile.className = 'tile';
      tile.removeAttribute('data-hint');

      if (r < round.guesses.length) {
        tile.textContent = round.guesses[r][c];
        tile.classList.add('filled', round.evaluations[r][c]);
      } else if (r === activeRowIdx && round.status === 'playing') {
        const ch = currentGuess[c] || '';
        tile.textContent = ch;
        if (ch) {
          tile.classList.add('filled');
        } else if (
          state.mode === 'endless' &&
          round.hintUsed &&
          round.hintPos === c
        ) {
          tile.classList.add('hint-ghost');
          tile.setAttribute('data-hint', targetEntry.word[c]);
        }
      } else {
        tile.textContent = '';
      }
    }
  }
}

function renderKeyboard() {
  const { round } = getActiveRound();
  const keyStates = computeKeyStates(round);

  const buttons = keyboardEl.querySelectorAll('.kb-key');
  for (const btn of buttons) {
    const key = btn.dataset.key;
    if (key === 'ENTER' || key === 'BACK') continue;
    btn.classList.remove('correct', 'present', 'absent');
    const st = keyStates[key];
    if (st && st !== 'unused') {
      btn.classList.add(st);
    }
  }
}

function renderModeBar() {
  const { puzzleNumber } = getDailyIndex(getLocalDateStr());
  document.getElementById('daily-number-badge').textContent = `#${puzzleNumber}`;
  document.getElementById('endless-streak-badge').textContent = `🔥 ${state.endlessStats.curStreak}`;

  const tabDaily = document.getElementById('tab-daily');
  const tabEndless = document.getElementById('tab-endless');
  tabDaily.classList.toggle('active', state.mode === 'daily');
  tabDaily.setAttribute('aria-selected', String(state.mode === 'daily'));
  tabEndless.classList.toggle('active', state.mode === 'endless');
  tabEndless.setAttribute('aria-selected', String(state.mode === 'endless'));

  const hintBtn = document.getElementById('btn-hint');
  if (state.mode === 'endless' && state.endless.status === 'playing') {
    hintBtn.classList.remove('hidden');
    hintBtn.disabled = Boolean(state.endless.hintUsed);
  } else {
    hintBtn.classList.add('hidden');
  }
}

function applyThemeAndPrefs() {
  const root = document.documentElement;
  root.setAttribute('data-theme', state.settings.theme);
  root.setAttribute('data-contrast', state.settings.contrast);
  root.setAttribute('lang', state.settings.lang);

  const metaTheme = document.getElementById('meta-theme-color');
  if (metaTheme) {
    metaTheme.setAttribute('content', state.settings.theme === 'light' ? '#f6f8fa' : '#0d1117');
  }

  document.body.classList.toggle('hide-hints', !state.settings.showHints);
  soundFX.setEnabled(state.settings.sound);

  document.getElementById('toggle-theme').checked = state.settings.theme === 'light';
  document.getElementById('toggle-contrast').checked = state.settings.contrast === 'high';
  document.getElementById('toggle-sound').checked = state.settings.sound;
  document.getElementById('toggle-hard').checked = state.settings.hardMode;
  document.getElementById('toggle-hints').checked = state.settings.showHints;
  document.getElementById('toggle-strict').checked = state.settings.strictDict;
}

function applyTranslations() {
  document.getElementById('app-title').textContent = t('appTitle');
  document.getElementById('app-subtitle').textContent = t('appSubtitle');
  document.getElementById('btn-lang').textContent = state.settings.lang.toUpperCase();
  document.getElementById('label-daily').textContent = t('dailyTab');
  document.getElementById('label-endless').textContent = t('endlessTab');
  document.getElementById('label-hint').textContent = t('hintBtn');

  // Help Modal
  document.getElementById('help-title').textContent = t('helpTitle');
  document.getElementById('help-intro').textContent = t('helpIntro');
  document.getElementById('help-rule1').textContent = t('helpRule1');
  document.getElementById('help-green-desc').textContent = t('helpGreenDesc');
  document.getElementById('help-yellow-desc').textContent = t('helpYellowDesc');
  document.getElementById('help-gray-desc').textContent = t('helpGrayDesc');
  document.getElementById('help-modes-title').textContent = t('helpModesTitle');
  document.getElementById('help-modes-desc').textContent = t('helpModesDesc');

  // Stats Modal
  document.getElementById('stats-title').textContent = t('statsTitle');
  document.getElementById('reveal-label').textContent = t('targetWordLabel');
  document.getElementById('reveal-meaning-label').textContent = t('meaningLabel');
  document.getElementById('lbl-played').textContent = t('played');
  document.getElementById('lbl-winpct').textContent = t('winPct');
  document.getElementById('lbl-curstreak').textContent = t('curStreak');
  document.getElementById('lbl-maxstreak').textContent = t('maxStreak');
  document.getElementById('dist-title').textContent = t('distTitle');
  document.getElementById('lbl-next-word').textContent = t('nextWordIn');
  document.getElementById('btn-new-endless').textContent = t('newEndlessBtn');
  document.getElementById('lbl-share').textContent = t('shareBtn');

  // Settings Modal
  document.getElementById('settings-title').textContent = t('settingsTitle');
  document.getElementById('set-lang-lbl').textContent = t('langLabel');
  document.getElementById('set-lang-desc').textContent = t('langDesc');
  document.getElementById('set-theme-lbl').textContent = t('themeLabel');
  document.getElementById('set-theme-desc').textContent = t('themeDesc');
  document.getElementById('set-contrast-lbl').textContent = t('contrastLabel');
  document.getElementById('set-contrast-desc').textContent = t('contrastDesc');
  document.getElementById('set-sound-lbl').textContent = t('soundLabel');
  document.getElementById('set-sound-desc').textContent = t('soundDesc');
  document.getElementById('set-hard-lbl').textContent = t('hardModeLabel');
  document.getElementById('set-hard-desc').textContent = t('hardModeDesc');
  document.getElementById('set-hints-lbl').textContent = t('hintsLabel');
  document.getElementById('set-hints-desc').textContent = t('hintsDesc');
  document.getElementById('set-strict-lbl').textContent = t('strictDictLabel');
  document.getElementById('set-strict-desc').textContent = t('strictDictDesc');

  // Install Modal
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
}

function renderAll() {
  applyThemeAndPrefs();
  applyTranslations();
  renderModeBar();
  renderBoard();
  renderKeyboard();
}

function shakeCurrentRow() {
  const { round } = getActiveRound();
  const rowEl = boardEl.children[round.guesses.length];
  if (!rowEl) return;
  rowEl.classList.remove('shake');
  void rowEl.offsetWidth;
  rowEl.classList.add('shake');
}

function validateGuess(guess, round) {
  if (guess.length < WORD_LENGTH) {
    return t('toastNotEnough');
  }
  if (!GEORGIAN_ALPHABET_REGEX.test(guess)) {
    return t('toastNotGeorgian');
  }
  const hasVowel = [...guess].some((ch) => GEORGIAN_VOWELS.has(ch));
  const hasQuadRepeat = /(.)\1\1\1/.test(guess);
  if (!hasVowel || hasQuadRepeat) {
    return t('toastNoVowel');
  }
  if (state.settings.strictDict && !VALID_WORD_SET.has(guess)) {
    return t('toastNotInDict');
  }
  if (state.settings.hardMode && round.guesses.length > 0) {
    const prevIdx = round.guesses.length - 1;
    const prevGuess = round.guesses[prevIdx];
    const prevEval = round.evaluations[prevIdx];

    for (let i = 0; i < WORD_LENGTH; i++) {
      if (prevEval[i] === 'correct' && guess[i] !== prevGuess[i]) {
        return t('toastHardGreen', i + 1, prevGuess[i]);
      }
    }

    // Also check all previously revealed present/correct letters
    const requiredPresent = new Set();
    for (let r = 0; r < round.guesses.length; r++) {
      for (let c = 0; c < WORD_LENGTH; c++) {
        if (round.evaluations[r][c] === 'present') {
          requiredPresent.add(round.guesses[r][c]);
        }
      }
    }
    for (const ch of requiredPresent) {
      if (!guess.includes(ch)) {
        return t('toastHardYellow', ch);
      }
    }
  }
  return null;
}

function handleInput(key) {
  if (isAnimating) return;
  if (!modalBackdrop.classList.contains('hidden')) return;

  const { round, stats, targetEntry } = getActiveRound();
  if (round.status !== 'playing') return;

  if (key === 'BACK') {
    if (currentGuess.length > 0) {
      currentGuess = currentGuess.slice(0, -1);
      soundFX.playDelete();
      renderBoard();
    }
    return;
  }

  if (key === 'ENTER') {
    const errorMsg = validateGuess(currentGuess, round);
    if (errorMsg) {
      soundFX.playError();
      shakeCurrentRow();
      showToast(errorMsg);
      return;
    }
    submitGuess(currentGuess, round, stats, targetEntry);
    return;
  }

  if (/^[ა-ჰ]$/.test(key) && currentGuess.length < WORD_LENGTH) {
    currentGuess += key;
    soundFX.playKey();
    renderBoard();
  }
}

function submitGuess(guess, round, stats, targetEntry) {
  isAnimating = true;
  const rowIdx = round.guesses.length;
  const evaluation = evaluateGuess(guess, targetEntry.word);
  round.guesses.push(guess);
  round.evaluations.push(evaluation);
  currentGuess = '';

  const rowEl = boardEl.children[rowIdx];
  const stepDelay = 190;

  for (let c = 0; c < WORD_LENGTH; c++) {
    const tile = rowEl.children[c];
    setTimeout(() => {
      tile.classList.add('flip');
      setTimeout(() => {
        tile.classList.remove('hint-ghost');
        tile.removeAttribute('data-hint');
        tile.classList.add(evaluation[c]);
        soundFX.playFlip(evaluation[c]);
      }, 240);
    }, c * stepDelay);
  }

  const totalRevealMs = WORD_LENGTH * stepDelay + 340;
  setTimeout(() => {
    const isWin = evaluation.every((s) => s === 'correct');
    const isLoss = !isWin && round.guesses.length >= MAX_ROWS;

    if (isWin) {
      round.status = 'won';
      recordOutcome(stats, true, round.guesses.length, round.date);
      soundFX.playWin();
      bounceRow(rowEl);
      launchConfetti();
      const praise = t('toastWin');
      showToast(praise[round.guesses.length - 1] || praise[0], 2400);
    } else if (isLoss) {
      round.status = 'lost';
      recordOutcome(stats, false, MAX_ROWS, round.date);
      soundFX.playLose();
      showToast(t('toastLose', targetEntry.word), 2800);
    }

    saveState();
    renderModeBar();
    renderKeyboard();
    isAnimating = false;

    if (isWin || isLoss) {
      setTimeout(() => openModal('stats'), isWin ? 1400 : 1000);
    }
  }, totalRevealMs);
}

function recordOutcome(stats, won, attempts, roundDate) {
  stats.played += 1;
  if (won) {
    stats.won += 1;
    stats.dist[attempts - 1] = (stats.dist[attempts - 1] || 0) + 1;

    if (state.mode === 'daily') {
      const yesterday = getYesterdayStr(roundDate);
      if (stats.lastWinDate === yesterday) {
        stats.curStreak += 1;
      } else if (stats.lastWinDate !== roundDate) {
        stats.curStreak = 1;
      }
      stats.lastWinDate = roundDate;
    } else {
      stats.curStreak += 1;
    }
    stats.maxStreak = Math.max(stats.maxStreak, stats.curStreak);
  } else {
    stats.curStreak = 0;
  }
}

function bounceRow(rowEl) {
  for (let c = 0; c < WORD_LENGTH; c++) {
    setTimeout(() => {
      rowEl.children[c].classList.add('bounce');
    }, c * 75);
  }
}

function useEndlessHint() {
  if (state.mode !== 'endless' || isAnimating) return;
  const round = state.endless;
  if (round.status !== 'playing') return;
  if (round.hintUsed) {
    showToast(t('toastHintUsed'));
    return;
  }

  const target = SOLUTION_WORDS[round.wordIdx].word;
  const solvedPositions = new Set();
  for (let r = 0; r < round.evaluations.length; r++) {
    for (let c = 0; c < WORD_LENGTH; c++) {
      if (round.evaluations[r][c] === 'correct') {
        solvedPositions.add(c);
      }
    }
  }

  const unsolved = [];
  for (let c = 0; c < WORD_LENGTH; c++) {
    if (!solvedPositions.has(c)) unsolved.push(c);
  }
  const pool = unsolved.length > 0 ? unsolved : [0, 1, 2, 3, 4];
  const chosenPos = pool[Math.floor(Math.random() * pool.length)];

  round.hintUsed = true;
  round.hintPos = chosenPos;
  saveState();
  soundFX.playKey();
  renderModeBar();
  renderBoard();
  showToast(t('toastHintReveal', chosenPos + 1, target[chosenPos]), 2800);
}

function startNewEndlessRound() {
  const prevIdx = state.endless.wordIdx;
  const recent = [...(state.endless.recentIndices || []), prevIdx].slice(-25);
  state.endless = {
    wordIdx: pickRandomEndlessIndex(recent),
    recentIndices: recent,
    guesses: [],
    evaluations: [],
    status: 'playing',
    hintUsed: false,
    hintPos: null,
  };
  currentGuess = '';
  saveState();
  closeModals();
  renderAll();
}

function updateStatsModal() {
  const { round, stats, targetEntry } = getActiveRound();

  const revealBox = document.getElementById('word-reveal-box');
  if (round.status !== 'playing') {
    revealBox.classList.remove('hidden');
    document.getElementById('reveal-word').textContent = targetEntry.word;
    document.getElementById('reveal-meaning-text').textContent = targetEntry.en;
  } else {
    revealBox.classList.add('hidden');
  }

  const winPct = stats.played > 0 ? Math.round((stats.won / stats.played) * 100) : 0;
  document.getElementById('stat-played').textContent = String(stats.played);
  document.getElementById('stat-winpct').textContent = String(winPct);
  document.getElementById('stat-curstreak').textContent = String(stats.curStreak);
  document.getElementById('stat-maxstreak').textContent = String(stats.maxStreak);

  const chartEl = document.getElementById('dist-chart');
  chartEl.innerHTML = '';
  const maxVal = Math.max(1, ...stats.dist);
  const winningTry = round.status === 'won' ? round.guesses.length : -1;

  for (let i = 0; i < MAX_ROWS; i++) {
    const count = stats.dist[i] || 0;
    const pct = Math.max(8, Math.round((count / maxVal) * 100));

    const row = document.createElement('div');
    row.className = 'dist-row';

    const lbl = document.createElement('span');
    lbl.className = 'dist-label';
    lbl.textContent = String(i + 1);

    const wrap = document.createElement('div');
    wrap.className = 'dist-bar-wrap';

    const bar = document.createElement('div');
    bar.className = 'dist-bar';
    if (i + 1 === winningTry) bar.classList.add('highlight');
    bar.style.width = `${pct}%`;
    bar.textContent = String(count);

    wrap.appendChild(bar);
    row.appendChild(lbl);
    row.appendChild(wrap);
    chartEl.appendChild(row);
  }

  const footer = document.getElementById('stats-footer');
  const countdownBox = document.getElementById('daily-countdown-box');
  const newEndlessBtn = document.getElementById('btn-new-endless');

  if (round.status !== 'playing') {
    footer.classList.remove('hidden');
    if (state.mode === 'daily') {
      countdownBox.classList.remove('hidden');
      newEndlessBtn.classList.add('hidden');
      startDailyCountdown();
    } else {
      countdownBox.classList.add('hidden');
      newEndlessBtn.classList.remove('hidden');
    }
  } else {
    footer.classList.add('hidden');
  }
}

function startDailyCountdown() {
  if (countdownTimerId) clearInterval(countdownTimerId);
  const update = () => {
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const diff = Math.max(0, Math.floor((tomorrow - now) / 1000));
    const h = String(Math.floor(diff / 3600)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
    const s = String(diff % 60).padStart(2, '0');
    document.getElementById('daily-countdown').textContent = `${h}:${m}:${s}`;
  };
  update();
  countdownTimerId = setInterval(update, 1000);
}

async function shareResult() {
  const { round, puzzleNumber } = getActiveRound();
  if (round.status === 'playing') return;

  const tries = round.status === 'won' ? String(round.guesses.length) : 'X';
  const header =
    state.mode === 'daily'
      ? t('shareHeaderDaily', puzzleNumber, tries)
      : t('shareHeaderEndless', tries);

  const isHighContrast = state.settings.contrast === 'high';
  const emojiMap = {
    correct: isHighContrast ? '🟧' : '🟩',
    present: isHighContrast ? '🟦' : '🟨',
    absent: '⬛',
  };

  const grid = round.evaluations
    .map((row) => row.map((st) => emojiMap[st]).join(''))
    .join('\n');

  const text = `${header}\n\n${grid}`;

  if (navigator.share) {
    try {
      await navigator.share({ text });
      return;
    } catch {
      // User cancelled or unsupported; fallback to clipboard
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    showToast(t('toastCopied'));
  } catch {
    showToast(t('toastCopied'));
  }
}

function updateInstallModal() {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  const standaloneMsg = document.getElementById('install-standalone-msg');
  const nativeBtn = document.getElementById('btn-install-native');

  standaloneMsg.classList.toggle('hidden', !isStandalone);
  nativeBtn.classList.toggle('hidden', !deferredInstallPrompt || isStandalone);
}

function openModal(name) {
  const modals = ['help', 'stats', 'settings', 'install'];
  for (const m of modals) {
    document.getElementById(`modal-${m}`).classList.toggle('hidden', m !== name);
  }
  if (name === 'stats') updateStatsModal();
  if (name === 'install') updateInstallModal();
  modalBackdrop.classList.remove('hidden');
}

function closeModals() {
  modalBackdrop.classList.add('hidden');
  if (countdownTimerId) {
    clearInterval(countdownTimerId);
    countdownTimerId = null;
  }
}

// Lightweight Canvas Confetti
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors =
    state.settings.contrast === 'high'
      ? ['#f97316', '#38bdf8', '#fbbf24', '#ffffff']
      : ['#10b981', '#eab308', '#34d399', '#f0f6fc'];

  const particles = Array.from({ length: 75 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 140,
    y: canvas.height * 0.42,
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
      p.alpha = Math.max(0, 1 - frame / 95);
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

    if (alive && frame < 100) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(tick);
}

function wireEvents() {
  // Header buttons
  document.getElementById('btn-help').addEventListener('click', () => openModal('help'));
  document.getElementById('btn-stats').addEventListener('click', () => openModal('stats'));
  document.getElementById('btn-settings').addEventListener('click', () => openModal('settings'));
  document.getElementById('btn-install').addEventListener('click', () => openModal('install'));

  const toggleLanguage = () => {
    state.settings.lang = state.settings.lang === 'ka' ? 'en' : 'ka';
    saveState();
    renderAll();
  };
  document.getElementById('btn-lang').addEventListener('click', toggleLanguage);
  document.getElementById('btn-settings-lang').addEventListener('click', toggleLanguage);

  // Mode tabs
  document.getElementById('tab-daily').addEventListener('click', () => {
    if (isAnimating || state.mode === 'daily') return;
    state.mode = 'daily';
    currentGuess = '';
    saveState();
    renderAll();
  });

  document.getElementById('tab-endless').addEventListener('click', () => {
    if (isAnimating || state.mode === 'endless') return;
    state.mode = 'endless';
    currentGuess = '';
    saveState();
    renderAll();
  });

  document.getElementById('btn-hint').addEventListener('click', useEndlessHint);
  document.getElementById('btn-new-endless').addEventListener('click', startNewEndlessRound);
  document.getElementById('btn-share').addEventListener('click', shareResult);

  // Settings toggles
  document.getElementById('toggle-theme').addEventListener('change', (e) => {
    state.settings.theme = e.target.checked ? 'light' : 'dark';
    saveState();
    applyThemeAndPrefs();
  });

  document.getElementById('toggle-contrast').addEventListener('change', (e) => {
    state.settings.contrast = e.target.checked ? 'high' : 'normal';
    saveState();
    applyThemeAndPrefs();
  });

  document.getElementById('toggle-sound').addEventListener('change', (e) => {
    state.settings.sound = e.target.checked;
    saveState();
    applyThemeAndPrefs();
  });

  document.getElementById('toggle-hard').addEventListener('change', (e) => {
    const { round } = getActiveRound();
    if (round.guesses.length > 0 && round.status === 'playing' && e.target.checked) {
      e.target.checked = false;
      showToast(t('toastHardLocked'));
      return;
    }
    state.settings.hardMode = e.target.checked;
    saveState();
    applyThemeAndPrefs();
  });

  document.getElementById('toggle-hints').addEventListener('change', (e) => {
    state.settings.showHints = e.target.checked;
    saveState();
    applyThemeAndPrefs();
  });

  document.getElementById('toggle-strict').addEventListener('change', (e) => {
    state.settings.strictDict = e.target.checked;
    saveState();
    applyThemeAndPrefs();
  });

  // Modal close handlers
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop || e.target.closest('[data-close]')) {
      closeModals();
    }
  });

  // Physical Keyboard support (Georgian + QWERTY mapping)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.classList.contains('hidden')) {
      closeModals();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === 'Enter') {
      e.preventDefault();
      handleInput('ENTER');
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      handleInput('BACK');
    } else if (/^[ა-ჰ]$/.test(e.key)) {
      handleInput(e.key);
    } else if (KEY_TO_GEORGIAN[e.key]) {
      handleInput(KEY_TO_GEORGIAN[e.key]);
    } else if (KEY_TO_GEORGIAN[e.key.toLowerCase()]) {
      handleInput(KEY_TO_GEORGIAN[e.key.toLowerCase()]);
    }
  });

  // Native PWA Install Prompt (Android/Chrome/Edge)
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
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}

// Initialize
buildBoardDOM();
buildKeyboardDOM();
wireEvents();
renderAll();
registerServiceWorker();

if (!state.hasSeenHelp) {
  state.hasSeenHelp = true;
  saveState();
  openModal('help');
}
