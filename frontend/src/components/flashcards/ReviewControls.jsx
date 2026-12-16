import { STATUS_COLORS, getLevelIndex } from '../../constants/statusColors';
import { formatDate } from '../../functions/fornatDate';
import { parseTargetDate } from '../../functions/parseTargetDate';
import ReviewCountdown from './ReviewCountDown';
import { useCurrentTime } from '../../hooks/useCurrentTime';

export default function ReviewControls({ cardItem }) {
  const card = cardItem;
  const currentTime = useCurrentTime();

  const nextReviewDateObj = parseTargetDate(card?.next_review_date);

  const isWaiting5 =
    card?.level === 0 &&
    card?.status === 'LEARNING' &&
    nextReviewDateObj &&
    nextReviewDateObj > currentTime;

  const getReviewText = () => {
    if (!card) return 'Sem dados';

    if (
      card.next_review_date === null &&
      (card.level >= 4 || card.status === 'MASTERED')
    ) {
      return 'Memorizado!';
    }

    if (card.level === 0) {
      if (card.status === 'NEW') {
        return 'Novo Card';
      }
      if (isWaiting5) {
        return (
          <ReviewCountdown
            targetDate={card.next_review_date}
            defaultMinutes={5}
          />
        );
      }
    }

    const formattedDate = formatDate(card.next_review_date);
    return formattedDate ? `Acerto! Revisão: ${formattedDate}` : 'Sem data';
  };

  const activeIndex = getLevelIndex(card?.level ?? 0);

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center px-4 grow gap-4">
      <div className="flex-1 min-w-0 text-sm font-medium text-stone-700 truncate">
        {getReviewText()}
      </div>

      <ul role="list" className="flex flex-row items-center gap-2 shrink-0">
        {STATUS_COLORS.map((color, index) => {
          const isActive = activeIndex === index;
          return (
            <li
              key={color.level}
              title={color.label}
              className={`h-3 w-3 rounded-full ${
                isActive ? `${color.active} border-2` : color.inactive
              }`}
            />
          );
        })}
      </ul>
    </div>
  );
}