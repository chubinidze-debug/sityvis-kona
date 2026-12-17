// Local user registration, salted SHA-256 login, progress & leaderboard for სიტყვის კონა

const AUTH_STORAGE_KEY = 'sityvis_kona_auth_v2';

export const AVATARS = ['🦊', '🦁', '🦉', '🐺', '🦅', '🐼', '🌟', '🔥', '🏔️', '🎭'];

const BENCHMARK_PLAYERS = [
  { username: 'nino_k', displayName: 'ნინო', avatar: '🦉', totalEarned: 1120, solvedCount: 44, bestStreak: 14, isBenchmark: true },
  { username: 'giorgi_t', displayName: 'გიორგი', avatar: '🦅', totalEarned: 860, solvedCount: 35, bestStreak: 11, isBenchmark: true },
  { username: 'mariami_m', displayName: 'მარიამი', avatar: '🌟', totalEarned: 580, solvedCount: 24, bestStreak: 8, isBenchmark: true },
  { username: 'luka_g', displayName: 'ლუკა', avatar: '🐺', totalEarned: 370, solvedCount: 16, bestStreak: 6, isBenchmark: true },
  { username: 'ana_b', displayName: 'ანა', avatar: '🦊', totalEarned: 210, solvedCount: 9, bestStreak: 4, isBenchmark: true },
  { username: 'daviti_s', displayName: 'დავითი', avatar: '🦁', totalEarned: 115, solvedCount: 4, bestStreak: 3, isBenchmark: true },
];

function loadStore() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        currentUsername: parsed.currentUsername || null,
        users: parsed.users && typeof parsed.users === 'object' ? parsed.users : {},
      };
    }
  } catch {
    // Ignore corrupted storage
  }
  return { currentUsername: null, users: {} };
}

function saveStore(store) {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota errors
  }
}

function randomSalt() {
  const bytes = new Uint8Array(8);
  if (window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password, salt) {
  const input = `${salt}:${password}`;
  if (window.crypto?.subtle) {
    const enc = new TextEncoder().encode(input);
    const buf = await window.crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback deterministic hash if SubtleCrypto is unavailable on insecure origins
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function createFreshProfile({ username, displayName, avatar, salt, passwordHash, isGuest = false }) {
  return {
    username,
    displayName,
    avatar: AVATARS.includes(avatar) ? avatar : AVATARS[0],
    salt,
    passwordHash,
    isGuest,
    points: 50,
    totalEarned: 50,
    currentLevelIdx: 0,
    solvedIds: [],
    streak: 0,
    bestStreak: 0,
    hintsUsed: 0,
    noHintWins: 0,
    levelHints: {},
    bonusQuiz: { date: '', earnedToday: 0, seenIds: [] },
    createdAt: Date.now(),
  };
}

export function getCurrentUser() {
  const store = loadStore();
  if (!store.currentUsername) return null;
  return store.users[store.currentUsername] || null;
}

export function saveCurrentUser(mutatorFn) {
  const store = loadStore();
  const key = store.currentUsername;
  if (!key || !store.users[key]) return null;
  const updated = mutatorFn(structuredClone(store.users[key])) || store.users[key];
  store.users[key] = updated;
  saveStore(store);
  return updated;
}

export async function registerUser({ username, displayName, avatar, password }) {
  const cleanUser = String(username || '').trim().toLowerCase();
  const cleanName = String(displayName || '').trim() || cleanUser;
  const pass = String(password || '');

  if (cleanUser.length < 2) {
    return { ok: false, error: 'errShortUser' };
  }
  if (cleanUser === 'guest') {
    return { ok: false, error: 'errUserExists' };
  }
  if (pass.length < 4) {
    return { ok: false, error: 'errShortPass' };
  }

  const store = loadStore();
  if (store.users[cleanUser]) {
    return { ok: false, error: 'errUserExists' };
  }

  const salt = randomSalt();
  const passwordHash = await hashPassword(pass, salt);
  const profile = createFreshProfile({
    username: cleanUser,
    displayName: cleanName,
    avatar,
    salt,
    passwordHash,
    isGuest: false,
  });

  store.users[cleanUser] = profile;
  store.currentUsername = cleanUser;
  saveStore(store);
  return { ok: true, user: profile };
}

export async function loginUser({ username, password }) {
  const cleanUser = String(username || '').trim().toLowerCase();
  const pass = String(password || '');

  const store = loadStore();
  const user = store.users[cleanUser];
  if (!user || user.isGuest) {
    return { ok: false, error: 'errInvalidCreds' };
  }

  const computed = await hashPassword(pass, user.salt);
  if (computed !== user.passwordHash) {
    return { ok: false, error: 'errInvalidCreds' };
  }

  store.currentUsername = cleanUser;
  saveStore(store);
  return { ok: true, user };
}

export function loginAsGuest(lang = 'ka') {
  const store = loadStore();
  if (!store.users.guest) {
    store.users.guest = createFreshProfile({
      username: 'guest',
      displayName: lang === 'en' ? 'Guest' : 'სტუმარი',
      avatar: '🎭',
      salt: '',
      passwordHash: '',
      isGuest: true,
    });
  }
  store.currentUsername = 'guest';
  saveStore(store);
  return store.users.guest;
}

export function logoutUser() {
  const store = loadStore();
  store.currentUsername = null;
  saveStore(store);
}

export function getLeaderboard() {
  const store = loadStore();
  const currentKey = store.currentUsername;

  const localPlayers = Object.values(store.users)
    .filter((u) => !u.isGuest || u.username === currentKey || (u.solvedIds?.length || 0) > 0)
    .map((u) => ({
      username: u.username,
      displayName: u.displayName,
      avatar: u.avatar,
      totalEarned: u.totalEarned || 0,
      solvedCount: (u.solvedIds || []).length,
      bestStreak: u.bestStreak || 0,
      isCurrent: u.username === currentKey,
      isBenchmark: false,
    }));

  const combined = [...localPlayers, ...BENCHMARK_PLAYERS];
  combined.sort((a, b) => {
    if (b.totalEarned !== a.totalEarned) return b.totalEarned - a.totalEarned;
    if (b.solvedCount !== a.solvedCount) return b.solvedCount - a.solvedCount;
    return b.bestStreak - a.bestStreak;
  });

  return combined;
}
