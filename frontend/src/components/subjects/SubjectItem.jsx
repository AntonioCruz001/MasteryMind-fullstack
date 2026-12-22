import Button from '../ui/Button';
import { useNavigate } from 'react-router-dom';

export default function SubjectItem({ subject, onEdit, highlighted = false }) {
  const navigate = useNavigate();
  if (!subject) return null;

  const handleOpenEdit = (e) => {
    e.stopPropagation();
    onEdit(subject);
  };

  return (
    <div
      onClick={() => navigate(`/home/subjects/${subject.id}/flashcards`)}
      className={`flex flex-col gap-1 bg-brandCard p-4 rounded-xl shadow-sm border cursor-pointer hover:shadow-md hover:border-brandPrimary transition-all group ${
        highlighted
          ? 'border-brandPrimary ring-2 ring-brandPrimary/30'
          : 'border-brandBorder'
      }`}
    >
      <div className="flex justify-between items-center gap-2">
        <span className="font-bold text-base text-brandText group-hover:text-brandPrimary transition-colors truncate">
          {subject.name}
        </span>

        <Button
          btnType="gear"
          className="w-6 flex justify-center items-center shrink-0"
          onClick={handleOpenEdit}
        />
      </div>

      {subject.description && (
        <span className="text-sm text-brandTextMuted line-clamp-2">
          {subject.description}
        </span>
      )}
    </div>
  );
}