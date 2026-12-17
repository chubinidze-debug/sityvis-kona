// Real-time synchronized 1v1 Duel rooms client via Supabase RPCs + short-interval polling
const SUPABASE_URL = 'https://oktgfwmlzuxcbquewejf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_BaxrOJ7w-G1nnxoLtgfHMw_Kb7Hidj5';
const PLAYER_ID_KEY = 'sityvis_kona_duel_pid_v1';

export function getDuelPlayerId(username = '') {
  try {
    let pid = localStorage.getItem(PLAYER_ID_KEY);
    if (!pid) {
      pid = `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem(PLAYER_ID_KEY, pid);
    }
    return username && username !== 'guest' ? `${username}:${pid.slice(-6)}` : `guest:${pid}`;
  } catch {
    return `tmp:${Math.random().toString(36).slice(2, 10)}`;
  }
}

export function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

async function callRpc(fnName, body) {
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
    const text = await res.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = { message: text };
    }

    if (!res.ok) {
      const msg = String(data?.message || text || '');
      const code = String(data?.code || '');
      const missingTable =
        res.status === 404 ||
        code === 'PGRST202' ||
        code === '42P01' ||
        msg.includes('Could not find the function') ||
        msg.includes('does not exist');
      return { ok: false, missingTable, message: msg };
    }
    const row = Array.isArray(data) ? data[0] : data;
    return { ok: true, room: row };
  } catch {
    return { ok: false, networkError: true, message: 'Network error' };
  }
}

export function createDuelRoom({ code, topic, questionCount, seed, hostId, hostName, hostAvatar }) {
  return callRpc('create_duel_room', {
    p_code: code,
    p_topic: topic,
    p_question_count: questionCount,
    p_seed: seed,
    p_host_id: hostId,
    p_host_name: hostName,
    p_host_avatar: hostAvatar,
  });
}

export function joinDuelRoom({ code, guestId, guestName, guestAvatar }) {
  return callRpc('join_duel_room', {
    p_code: String(code || '').trim().toUpperCase(),
    p_guest_id: guestId,
    p_guest_name: guestName,
    p_guest_avatar: guestAvatar,
  });
}

export function setDuelReady({ code, playerId, ready }) {
  return callRpc('set_duel_ready', {
    p_code: code,
    p_player_id: playerId,
    p_ready: Boolean(ready),
  });
}

export function updateDuelProgress({ code, playerId, progress, score, correct, done, timeSec }) {
  return callRpc('update_duel_progress', {
    p_code: code,
    p_player_id: playerId,
    p_progress: progress,
    p_score: score,
    p_correct: correct,
    p_done: Boolean(done),
    p_time_sec: timeSec,
  });
}

export function rematchDuelRoom({ code, playerId, topic, questionCount, seed }) {
  return callRpc('rematch_duel_room', {
    p_code: code,
    p_player_id: playerId,
    p_topic: topic,
    p_question_count: questionCount,
    p_seed: seed,
  });
}

export async function fetchDuelRoom(code) {
  try {
    const clean = encodeURIComponent(String(code || '').trim().toUpperCase());
    const res = await fetch(`${SUPABASE_URL}/rest/v1/duel_rooms?code=eq.${clean}&select=*`, {
      headers: { apikey: SUPABASE_KEY },
      cache: 'no-store',
    });
    if (!res.ok) {
      return { ok: false, missingTable: res.status === 404 };
    }
    const rows = await res.json();
    if (!Array.isArray(rows) || rows.length === 0) {
      return { ok: false, notFound: true };
    }
    return { ok: true, room: rows[0] };
  } catch {
    return { ok: false, networkError: true };
  }
}
