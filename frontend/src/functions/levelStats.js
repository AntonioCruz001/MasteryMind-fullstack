import { LEVEL_CONFIG } from "../constants/levelStatsConfig";

export function buildLevelStats(cards = []) {
  const safeCards = Array.isArray(cards) ? cards : [];
  const counts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };

  safeCards.forEach((card) => {
    const rawLevel = card?.level ?? 0;
    const normalizedLevel = rawLevel >= 4 ? 4 : rawLevel;

    if (counts[normalizedLevel] !== undefined) {
      counts[normalizedLevel] += 1;
    } else {
      counts[0] += 1;
    }
  });

  const total = safeCards.length;

  return LEVEL_CONFIG.map((cfg) => {
    const count = counts[cfg.level] || 0;
    const percentage = total > 0 ? Math.round((count / total) * 100) : 0;

    return {
      ...cfg,
      count,
      percentage,
    };
  });
}