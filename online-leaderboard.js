// Supabase Global Online Leaderboard (Top 50) for სიტყვის კონა

const SUPABASE_URL = 'https://oktgfwmlzuxcbquewejf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_BaxrOJ7w-G1nnxoLtgfHMw_Kb7Hidj5';

export async function syncScoreToOnline(user, solvedCount) {
  if (!user || user.isGuest || !user.syncSecret) {
    return { ok: false, skipped: true };
  }
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/upsert_leaderboard_entry`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        p_username: user.username,
        p_display_name: user.displayName || user.username,
        p_avatar: user.avatar || '🎭',
        p_total_earned: Math.max(0, Math.round(user.totalEarned || 0)),
        p_solved_count: Math.max(0, Math.round(solvedCount || 0)),
        p_best_streak: Math.max(0, Math.round(user.bestStreak || 0)),
        p_best_blitz: Math.max(0, Math.round(user.bestBlitzScore || 0)),
        p_secret: user.syncSecret,
      }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

export async function fetchGlobalLeaderboard(currentUsername, limit = 50) {
  try {
    const url =
      `${SUPABASE_URL}/rest/v1/leaderboard_public` +
      `?select=username,display_name,avatar,total_earned,solved_count,best_streak,best_blitz` +
      `&order=total_earned.desc,solved_count.desc&limit=${limit}`;

    const res = await fetch(url, {
      headers: { apikey: SUPABASE_KEY },
      cache: 'no-store',
    });
    if (!res.ok) return { ok: false, rows: [] };

    const data = await res.json();
    const rows = Array.isArray(data)
      ? data.map((row) => ({
          username: row.username,
          displayName: row.display_name,
          avatar: row.avatar || '🎭',
          totalEarned: row.total_earned || 0,
          solvedCount: row.solved_count || 0,
          bestStreak: row.best_streak || 0,
          bestBlitzScore: row.best_blitz || 0,
          isCurrent: Boolean(currentUsername && row.username === currentUsername),
        }))
      : [];

    return { ok: true, rows };
  } catch {
    return { ok: false, rows: [] };
  }
}
