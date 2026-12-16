import Button from "../ui/Button"
import { useNavigate } from 'react-router-dom';

export default function SubjectItem({ subject, onEdit }) {

    const navigate = useNavigate();
    if (!subject) return null;

    const handleOpenEdit = (e) => {
        e.stopPropagation();
        onEdit(subject);
    }

    return <div

        onClick={() => navigate(`/home/subjects/${subject.id}/flashcards`)}
        className="flex flex-col gap-1 bg-brandCard p-5 rounded-2xl shadow-sm border border-gray-100  cursor-pointer hover:shadow-md hover:border-brandPrimary transition-all group"
    >
        <div className="flex justify-between items-center">
            <span className="font-bold text-lg text-brandText group-hover:text-brandPrimary transition-colors">
                {subject.name}
            </span>

            <Button btnType="gear" className="w-6 flex justify-center items-center" onClick={handleOpenEdit} />

        </div>
        {subject.description && (
            <span className="text-sm text-gray-500 line-clamp-2">{subject.description}</span>
        )}
    </div>
}