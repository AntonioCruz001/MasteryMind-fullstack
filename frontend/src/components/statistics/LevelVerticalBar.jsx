export default function LevelVerticalBar({
  shortLabel,
  label,
  count,
  percentage,
  barClass,
  trackClass = 'bg-black/10',
}) {
  return (
    <div
      title={`${label}: ${count} (${percentage}%)`}
      className="flex flex-col items-center gap-1.5 min-w-0 flex-1"
    >
      <span className="text-xs font-bold text-brandText tabular-nums">
        {percentage}%
      </span>

      <div
        className={`w-6 sm:w-8 h-28 rounded-lg overflow-hidden flex items-end p-0.5 border border-black/5 ${trackClass}`}
      >
        <div
          className={`w-full rounded-md transition-all duration-500 ${barClass}`}
          style={{ height: `${percentage}%` }}
        />
      </div>

      <span className="text-xs font-semibold text-brandText truncate w-full text-center">
        {shortLabel}
      </span>

      <span className="text-[11px] text-brandTextMuted tabular-nums">
        {count} {count === 1 ? 'card' : 'cards'}
      </span>
    </div>
  );
}