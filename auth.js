// Local user registration, salted SHA-256 login, progress & leaderboard for სიტყვის კონა

const AUTH_STORAGE_KEY = 'sityvis_kona_auth_v2';
const SUPABASE_URL = 'https://oktgfwmlzuxcbquewejf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_BaxrOJ7w-G1nnxoLtgfHMw_Kb7Hidj5';

export const AVATARS = ['🦊', '🦁', '🦉', '🐺', '🦅', '🐼', '🌟', '🔥', '🏔️', '🎭'];

async function callCloudRpc(fnName, body) {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      cache: 'no-store',
    });
    if (!res.ok) {
      return { unavailable: true };
    }
    const data = await res.json();
    return data && typeof data === 'object' ? data : { unavailable: true };
  } catch {
    return { unavailable: true };
  }
}

function buildCloudPayload(u) {
  const clean = { ...u };
  delete clean.salt;
  delete clean.passwordHash;
  return clean;
}

let cloudSyncTimer = null;
export function syncAccountToCloud(user) {
  if (!user || user.isGuest || !user.username || !user.passwordHash) return;
  const snapshot = structuredClone(user);
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(async () => {
    const res = await callCloudRpc('cloud_save_profile', {
      p_username: snapshot.username,
      p_password_hash: snapshot.passwordHash,
      p_profile_json: buildCloudPayload(snapshot),
    });
    if (res?.ok && !snapshot.cloudSynced) {
      const store = loadStore();
      if (store.users[snapshot.username]) {
        store.users[snapshot.username].cloudSynced = true;
        saveStore(store);
      }
    } else if (res && !res.unavailable && !res.ok && snapshot.salt) {
      // Account may only have existed locally before SQL ran; register it into cloud
      const reg = await callCloudRpc('cloud_register_account', {
        p_username: snapshot.username,
        p_display_name: snapshot.displayName || snapshot.username,
        p_avatar: snapshot.avatar || '🎭',
        p_salt: snapshot.salt,
        p_password_hash: snapshot.passwordHash,
        p_profile_json: buildCloudPayload(snapshot),
      });
      if (reg?.ok) {
        const store = loadStore();
        if (store.users[snapshot.username]) {
          store.users[snapshot.username].cloudSynced = true;
          saveStore(store);
        }
      }
    }
  }, 500);
}

const BENCHMARK_PLAYERS = [
  { username: 'nino_k', displayName: 'ნინო', avatar: '🦉', totalEarned: 1120, solvedCount: 44, bestStreak: 14, bestBlitzScore: 9, isBenchmark: true },
  { username: 'giorgi_t', displayName: 'გიორგი', avatar: '🦅', totalEarned: 860, solvedCount: 35, bestStreak: 11, bestBlitzScore: 7, isBenchmark: true },
  { username: 'mariami_m', displayName: 'მარიამი', avatar: '🌟', totalEarned: 580, solvedCount: 24, bestStreak: 8, bestBlitzScore: 5, isBenchmark: true },
  { username: 'luka_g', displayName: 'ლუკა', avatar: '🐺', totalEarned: 370, solvedCount: 16, bestStreak: 6, bestBlitzScore: 4, isBenchmark: true },
  { username: 'ana_b', displayName: 'ანა', avatar: '🦊', totalEarned: 210, solvedCount: 9, bestStreak: 4, bestBlitzScore: 3, isBenchmark: true },
  { username: 'daviti_s', displayName: 'დავითი', avatar: '🦁', totalEarned: 115, solvedCount: 4, bestStreak: 3, bestBlitzScore: 2, isBenchmark: true },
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

function ensureProfileDefaults(u) {
  if (!u) return null;
  return {
    ...u,
    solvedIds: Array.isArray(u.solvedIds) ? u.solvedIds : [],
    solvedPackIds: Array.isArray(u.solvedPackIds) ? u.solvedPackIds : [],
    solvedSportIds: Array.isArray(u.solvedSportIds) ? u.solvedSportIds : [],
    levelHints: u.levelHints && typeof u.levelHints === 'object' ? u.levelHints : {},
    bonusQuiz: u.bonusQuiz && typeof u.bonusQuiz === 'object' ? u.bonusQuiz : { date: '', earnedToday: 0, seenIds: [] },
    dailyHistory: u.dailyHistory && typeof u.dailyHistory === 'object' ? u.dailyHistory : {},
    dailyStreak: u.dailyStreak || 0,
    bestDailyStreak: u.bestDailyStreak || 0,
    bestBlitzScore: u.bestBlitzScore || 0,
    blitzGames: u.blitzGames || 0,
    unlockedAchievements: Array.isArray(u.unlockedAchievements) ? u.unlockedAchievements : [],
    ownedThemes: Array.isArray(u.ownedThemes) && u.ownedThemes.length ? u.ownedThemes : ['dark'],
    activeTheme: u.activeTheme || 'dark',
    ownedAvatars: Array.isArray(u.ownedAvatars) ? u.ownedAvatars : [],
    challengesCompleted: u.challengesCompleted || 0,
    seenQuizIds: Array.isArray(u.seenQuizIds) ? u.seenQuizIds.slice(-1000) : [],
    seenBlitzIds: Array.isArray(u.seenBlitzIds) ? u.seenBlitzIds.slice(-300) : [],
    cloudSynced: Boolean(u.cloudSynced),
    syncSecret: u.syncSecret || '',
  };
}

export function totalSolvedCount(u) {
  if (!u) return 0;
  return (u.solvedIds?.length || 0) + (u.solvedPackIds?.length || 0) + (u.solvedSportIds?.length || 0);
}

function createFreshProfile({ username, displayName, avatar, salt, passwordHash, isGuest = false }) {
  return ensureProfileDefaults({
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
    solvedPackIds: [],
    solvedSportIds: [],
    streak: 0,
    bestStreak: 0,
    hintsUsed: 0,
    noHintWins: 0,
    levelHints: {},
    bonusQuiz: { date: '', earnedToday: 0, seenIds: [] },
    dailyHistory: {},
    dailyStreak: 0,
    bestDailyStreak: 0,
    bestBlitzScore: 0,
    blitzGames: 0,
    unlockedAchievements: [],
    ownedThemes: ['dark'],
    activeTheme: 'dark',
    ownedAvatars: [],
    challengesCompleted: 0,
    seenQuizIds: [],
    seenBlitzIds: [],
    cloudSynced: false,
    syncSecret: isGuest ? '' : randomSalt() + randomSalt(),
    createdAt: Date.now(),
  });
}

export function getCurrentUser() {
  const store = loadStore();
  if (!store.currentUsername || !store.users[store.currentUsername]) return null;
  const user = ensureProfileDefaults(store.users[store.currentUsername]);
  if (user && !user.isGuest && !user.syncSecret) {
    user.syncSecret = randomSalt() + randomSalt();
    store.users[store.currentUsername] = user;
    saveStore(store);
  }
  return user;
}

export function saveCurrentUser(mutatorFn) {
  const store = loadStore();
  const key = store.currentUsername;
  if (!key || !store.users[key]) return null;
  const base = ensureProfileDefaults(structuredClone(store.users[key]));
  const updated = ensureProfileDefaults(mutatorFn(base) || base);
  store.users[key] = updated;
  saveStore(store);
  return updated;
}

export function recordSeenQuizIds(ids = []) {
  if (!Array.isArray(ids) || ids.length === 0) return null;
  return saveCurrentUser((u) => {
    const merged = Array.from(new Set([...(u.seenQuizIds || []), ...ids.map(String)]));
    u.seenQuizIds = merged.slice(-1000);
    return u;
  });
}

export function updateAccountProfile({ displayName, avatar }) {
  const updated = saveCurrentUser((u) => {
    if (typeof displayName === 'string' && displayName.trim()) {
      u.displayName = displayName.trim().slice(0, 32);
    }
    if (avatar && AVATARS.includes(avatar)) {
      u.avatar = avatar;
    }
    return u;
  });
  if (updated) syncAccountToCloud(updated);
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

  const cloudRes = await callCloudRpc('cloud_register_account', {
    p_username: cleanUser,
    p_display_name: cleanName,
    p_avatar: profile.avatar,
    p_salt: salt,
    p_password_hash: passwordHash,
    p_profile_json: buildCloudPayload(profile),
  });
  if (cloudRes && !cloudRes.unavailable) {
    if (cloudRes.ok === false) {
      return { ok: false, error: cloudRes.error || 'errUserExists' };
    }
    if (cloudRes.ok) {
      profile.cloudSynced = true;
    }
  }

  store.users[cleanUser] = profile;
  store.currentUsername = cleanUser;
  saveStore(store);
  return { ok: true, user: profile };
}

export async function loginUser({ username, password }) {
  const cleanUser = String(username || '').trim().toLowerCase();
  const pass = String(password || '');
  if (cleanUser.length < 2 || !pass) {
    return { ok: false, error: 'errInvalidCreds' };
  }

  const store = loadStore();
  const localUser = store.users[cleanUser];

  if (localUser && !localUser.isGuest) {
    const computed = await hashPassword(pass, localUser.salt);
    if (computed === localUser.passwordHash) {
      const normalized = ensureProfileDefaults(localUser);
      store.users[cleanUser] = normalized;
      store.currentUsername = cleanUser;
      saveStore(store);
      if (!normalized.cloudSynced) syncAccountToCloud(normalized);
      return { ok: true, user: normalized };
    }
  }

  // Fallback / cross-device restore from Supabase cloud account
  const saltRes = await callCloudRpc('cloud_get_account_salt', { p_username: cleanUser });
  if (saltRes?.exists && saltRes.salt) {
    const cloudHash = await hashPassword(pass, saltRes.salt);
    const loginRes = await callCloudRpc('cloud_login_account', {
      p_username: cleanUser,
      p_password_hash: cloudHash,
    });
    if (loginRes?.ok) {
      const merged = ensureProfileDefaults({
        ...(loginRes.profile_json || {}),
        username: cleanUser,
        displayName: loginRes.display_name || loginRes.profile_json?.displayName || cleanUser,
        avatar: loginRes.avatar || loginRes.profile_json?.avatar || '🎭',
        salt: loginRes.salt,
        passwordHash: cloudHash,
        isGuest: false,
        cloudSynced: true,
      });
      store.users[cleanUser] = merged;
      store.currentUsername = cleanUser;
      saveStore(store);
      return { ok: true, user: merged };
    }
  }

  return { ok: false, error: 'errInvalidCreds' };
}

export function getLocalAccounts() {
  const store = loadStore();
  return Object.values(store.users)
    .filter((u) => u && !u.isGuest && u.username)
    .map((u) => ({
      username: u.username,
      displayName: u.displayName || u.username,
      avatar: u.avatar || '🎭',
    }));
}

export async function resetLocalPassword({ username, newPassword }) {
  const cleanUser = String(username || '').trim().toLowerCase();
  const pass = String(newPassword || '');

  if (pass.length < 4) {
    return { ok: false, error: 'errShortPass' };
  }

  const store = loadStore();
  const localUser = store.users[cleanUser];
  const salt = randomSalt();
  const passwordHash = await hashPassword(pass, salt);

  const cloudRes = await callCloudRpc('cloud_reset_password', {
    p_username: cleanUser,
    p_new_salt: salt,
    p_new_password_hash: passwordHash,
  });

  if ((!localUser || localUser.isGuest) && !(cloudRes && cloudRes.ok)) {
    return { ok: false, error: 'errUserNotFound' };
  }

  const baseProfile = localUser && !localUser.isGuest
    ? localUser
    : {
        ...(cloudRes.profile_json || {}),
        username: cleanUser,
        displayName: cloudRes.display_name || cleanUser,
        avatar: cloudRes.avatar || '🎭',
        isGuest: false,
      };

  const updated = ensureProfileDefaults({
    ...baseProfile,
    salt,
    passwordHash,
    cloudSynced: Boolean(cloudRes?.ok || baseProfile.cloudSynced),
  });

  store.users[cleanUser] = updated;
  store.currentUsername = cleanUser;
  saveStore(store);
  return { ok: true, user: updated };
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
    .map(ensureProfileDefaults)
    .filter((u) => !u.isGuest || u.username === currentKey || totalSolvedCount(u) > 0)
    .map((u) => ({
      username: u.username,
      displayName: u.displayName,
      avatar: u.avatar,
      totalEarned: u.totalEarned || 0,
      solvedCount: totalSolvedCount(u),
      bestStreak: u.bestStreak || 0,
      bestBlitzScore: u.bestBlitzScore || 0,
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
