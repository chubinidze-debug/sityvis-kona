// Ranks, Leagues, 10 Achievements (Medals), and Points Shop (Themes + Rare Avatars)

export const RANKS = [
  { id: 'student', icon: '🌱', ka: 'მოსწავლე', en: 'Apprentice', minScore: 0 },
  { id: 'seeker', icon: '🧭', ka: 'მაძიებელი', en: 'Explorer', minScore: 150 },
  { id: 'thinker', icon: '💡', ka: 'მოაზროვნე', en: 'Thinker', minScore: 400 },
  { id: 'scribe', icon: '📜', ka: 'მწიგნობარი', en: 'Scholar', minScore: 800 },
  { id: 'master', icon: '🎓', ka: 'სიტყვის ოსტატი', en: 'Word Master', minScore: 1400 },
  { id: 'sage', icon: '👑', ka: 'სულხან-საბას მემკვიდრე', en: 'Grand Lexicographer', minScore: 2200 },
];

export const LEAGUES = [
  { id: 'bronze', icon: '🥉', ka: 'ბრინჯაო', en: 'Bronze', minScore: 0 },
  { id: 'silver', icon: '🥈', ka: 'ვერცხლი', en: 'Silver', minScore: 300 },
  { id: 'gold', icon: '🥇', ka: 'ოქრო', en: 'Gold', minScore: 700 },
  { id: 'diamond', icon: '💎', ka: 'ოსტატთა ლიგა', en: 'Diamond', minScore: 1200 },
];

export function getUserRank(totalEarned = 0) {
  let current = RANKS[0];
  for (const r of RANKS) {
    if (totalEarned >= r.minScore) current = r;
  }
  return current;
}

export function getNextRank(totalEarned = 0) {
  for (const r of RANKS) {
    if (totalEarned < r.minScore) return r;
  }
  return null;
}

export function getLeague(totalEarned = 0) {
  let cur = LEAGUES[0];
  for (const l of LEAGUES) {
    if (totalEarned >= l.minScore) cur = l;
  }
  return cur;
}

export const SHOP_THEMES = [
  { id: 'dark', ka: 'ღამის ცა', en: 'Night Sky', price: 0, bg: '#0b101b', accent: '#10b981' },
  { id: 'wine', ka: 'ქართული ღვინო', en: 'Georgian Wine', price: 120, bg: '#160b12', accent: '#e11d48' },
  { id: 'svaneti', ka: 'სვანეთის ცა', en: 'Svaneti Sky', price: 140, bg: '#0b1324', accent: '#38bdf8' },
  { id: 'emerald', ka: 'ზურმუხტის ტყე', en: 'Emerald Forest', price: 150, bg: '#071712', accent: '#34d399' },
  { id: 'gold', ka: 'ოქროს ღამე', en: 'Royal Gold', price: 180, bg: '#141008', accent: '#f59e0b' },
];

export const SHOP_AVATARS = [
  { id: '⚡', ka: 'ელვა', en: 'Lightning', price: 70 },
  { id: '👑', ka: 'გვირგვინი', en: 'Crown', price: 80 },
  { id: '🦄', ka: 'მარტორქა', en: 'Unicorn', price: 90 },
  { id: '🐉', ka: 'დრაკონი', en: 'Dragon', price: 100 },
  { id: '🌌', ka: 'კოსმოსი', en: 'Cosmos', price: 110 },
  { id: '💎', ka: 'ბრილიანტი', en: 'Diamond', price: 150 },
];

export const ACHIEVEMENTS = [
  {
    id: 'first_win',
    icon: '🌟',
    ka: 'პირველი ნაბიჯი',
    en: 'First Step',
    descKa: 'გამოიცანი შენი პირველი სიტყვა',
    descEn: 'Solve your first level',
    reward: 10,
    check: (u) => ((u.solvedIds?.length || 0) + (u.solvedPackIds?.length || 0)) >= 1,
  },
  {
    id: 'streak_5',
    icon: '🔥',
    ka: 'შეუჩერებელი',
    en: 'On Fire',
    descKa: 'ააგროვე 5-იანი სერია',
    descEn: 'Reach a 5-word streak',
    reward: 15,
    check: (u) => (u.bestStreak || 0) >= 5,
  },
  {
    id: 'no_hint_10',
    icon: '🧠',
    ka: 'სუფთა გონება',
    en: 'Pure Mind',
    descKa: 'გამოიცანი 10 სიტყვა დახმარების გარეშე',
    descEn: 'Solve 10 levels without hints',
    reward: 25,
    check: (u) => (u.noHintWins || 0) >= 10,
  },
  {
    id: 'tier1_done',
    icon: '🥉',
    ka: 'დამწყების გვირგვინი',
    en: 'Beginner Clear',
    descKa: 'დახურე ყველა 15 დამწყები ლეველი',
    descEn: 'Solve all 15 Beginner levels',
    reward: 30,
    check: (u) => {
      const s = new Set(u.solvedIds || []);
      for (let i = 1; i <= 15; i++) if (!s.has(i)) return false;
      return true;
    },
  },
  {
    id: 'blitz_5',
    icon: '⏱️',
    ka: 'ელვის სისწრაფე',
    en: 'Blitz Sprinter',
    descKa: 'გამოიცანი 5+ სიტყვა ერთ ბლიც-რაუნდში',
    descEn: 'Score 5+ words in a Blitz run',
    reward: 25,
    check: (u) => (u.bestBlitzScore || 0) >= 5,
  },
  {
    id: 'daily_3',
    icon: '📅',
    ka: 'ყოველდღიური ჩვევა',
    en: 'Daily Habit',
    descKa: 'მიაღწიე 3-დღიან დღის სერიას',
    descEn: 'Reach a 3-day Daily streak',
    reward: 30,
    check: (u) => (u.bestDailyStreak || 0) >= 3,
  },
  {
    id: 'score_500',
    icon: '💰',
    ka: 'ქულების კოლექციონერი',
    en: 'Score Collector',
    descKa: 'დააგროვე 500+ ჯამური ქულა',
    descEn: 'Reach 500+ total earned points',
    reward: 25,
    check: (u) => (u.totalEarned || 0) >= 500,
  },
  {
    id: 'duel_1',
    icon: '⚔️',
    ka: 'დუელანტი',
    en: 'Challenger',
    descKa: 'დაასრულე მეგობრის 1v1 გამოწვევა',
    descEn: 'Complete a 1v1 friend duel',
    reward: 15,
    check: (u) => (u.challengesCompleted || 0) >= 1,
  },
  {
    id: 'pack_1',
    icon: '📚',
    ka: 'პაკეტის ოსტატი',
    en: 'Pack Master',
    descKa: 'სრულად გაიარე ნებისმიერი თემატური პაკეტი',
    descEn: 'Complete any full 10-level Thematic Pack',
    reward: 35,
    check: (u, packs) => {
      const s = new Set(u.solvedPackIds || []);
      return (packs || []).some((p) => p.levels.every((lvl) => s.has(lvl.id)));
    },
  },
  {
    id: 'legend_50',
    icon: '🏆',
    ka: 'სიტყვების ლეგენდა',
    en: 'Word Legend',
    descKa: 'გაიარე სულ 50+ ლეველი',
    descEn: 'Solve 50+ levels in total',
    reward: 50,
    check: (u) => ((u.solvedIds?.length || 0) + (u.solvedPackIds?.length || 0)) >= 50,
  },
];

export function evaluateNewAchievements(user, packs) {
  const already = new Set(user.unlockedAchievements || []);
  const newlyUnlocked = [];
  for (const ach of ACHIEVEMENTS) {
    if (!already.has(ach.id) && ach.check(user, packs)) {
      newlyUnlocked.push(ach);
    }
  }
  return newlyUnlocked;
}
