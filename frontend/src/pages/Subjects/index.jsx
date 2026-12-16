import { useState } from 'react';
import { useSubjects } from '../../hooks/useSubjects';
import api from '../../services/api';
import Button from '../../components/ui/Button';
import SubjectModal from '../../components/subjects/SubjectModal';
import SubjectsList from '../../components/subjects/SubjectsList';
import SubjectHeader from '../../components/subjects/SubjectsHeader';

export default function Subjects() {
    const { subjects, setSubjects, loading } = useSubjects();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSubject, setEditingSubject] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');

    const handleOpenNewSubject = () => {
        setEditingSubject(null);
        setIsModalOpen(true);
    };

    const handleEditSubject = (subject) => {
        setEditingSubject(subject);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingSubject(null);
    };

    const handleSaveSubject = async (subjectData) => {
        setErrorMessage('');
        try {
            if (editingSubject) {
                const response = await api.put(`/subjects/${editingSubject.id}`, subjectData);
                setSubjects((prev) =>
                    prev.map((s) => (s.id === editingSubject.id ? response.data : s))
                );
            } else {
                const response = await api.post('/subjects/', subjectData);
                setSubjects((prev) => [...prev, response.data]);
            }

            handleCloseModal();
        } catch (err) {
            setErrorMessage(err.response?.data?.detail || 'Erro ao salvar categoria.');
        }
    };

    const handleDeleteSubject = async (subjectId) => {
        setErrorMessage('');
        try {
            await api.delete(`/subjects/${subjectId}`);
            setSubjects((prev) => prev.filter((s) => s.id !== subjectId));
            handleCloseModal();
        } catch (err) {
            console.error('Erro ao excluir assunto:', err);
            setErrorMessage('Erro ao excluir categoria.');
        }
    };

    const handleHideSubject = async (subject) => {
        if (!subject?.id) return;
        setErrorMessage('');

        try {
            await api.put(`/subjects/${subject.id}/hide`, { is_hidden: true });
        } catch (err) {
            console.error('Erro ao ocultar assunto:', err);
            setErrorMessage('Erro ao ocultar categoria.');
        }
    };

    const handleHiddenModalFinished = (subjectID) => {
        setSubjects((prev) => prev.filter((s) => s.id !== subjectID));
        setEditingSubject(null);
    };

    return (
        <section className="flex flex-col gap-6 relative">
            <SubjectHeader onCreateClick={handleOpenNewSubject} title='Categorias'/>

            {errorMessage && (
                <div
                    role="alert"
                    className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-medium"
                >
                    {errorMessage}
                </div>
            )}

            <SubjectsList
                subjects={subjects}
                loading={loading}
                onEditSubject={handleEditSubject}
            />

            {isModalOpen && (
                <SubjectModal
                    isOpen={isModalOpen}
                    initialData={editingSubject}
                    onSubmit={handleSaveSubject}
                    onDelete={handleDeleteSubject}
                    onHide={handleHideSubject}
                    onHiddenSuccess={handleHiddenModalFinished}
                    onClose={handleCloseModal}
                />
            )}
        </section>
    );
}