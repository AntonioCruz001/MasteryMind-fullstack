import { useMemo } from 'react';
import { buildLevelStats } from '../../functions/levelStats';
import LevelVerticalBar from './LevelVerticalBar';

export default function SubjectLevelBlock({ title, subtitle, cards = [] }) {
  const levelStats = useMemo(() => buildLevelStats(cards), [cards]);

  return (
    <article className="bg-brandCard border border-brandBorder rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col gap-4 min-w-0">
      <div className="flex items-center justify-between gap-2 border-b border-brandBorder/60 pb-3">
        <div className="min-w-0">
          <h3 className="text-base font-bold text-brandText truncate">{title}</h3>
          {subtitle && (
            <p className="text-xs text-brandTextMuted truncate">{subtitle}</p>
          )}
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brandNavBg text-brandText shrink-0">
          {cards.length} {cards.length === 1 ? 'card' : 'cards'}
        </span>
      </div>

      {/* Todos os níveis em bloco horizontal, cada um com barra vertical */}
      <div className="grid grid-cols-5 gap-2 sm:gap-4 items-end pt-1">
        {levelStats.map((item) => (
          <LevelVerticalBar
            key={item.level}
            shortLabel={item.shortLabel}
            label={item.label}
            count={item.count}
            percentage={item.percentage}
            barClass={item.barClass}
          />
        ))}
      </div>
    </article>
  );
}