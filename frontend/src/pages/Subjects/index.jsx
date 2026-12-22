import { useState, useEffect, useRef } from 'react';
import { useSubjects } from '../../hooks/useSubjects';
import { useCategories } from '../../hooks/useCategories';
import api from '../../services/api';
import SubjectModal from '../../components/subjects/SubjectModal';
import CategoryModal from '../../components/subjects/CategoryModal';
import SubjectsList from '../../components/subjects/SubjectsList';
import SubjectHeader from '../../components/subjects/SubjectsHeader';

export default function Subjects() {
  const { subjects, setSubjects, loading } = useSubjects();
  const { categories, setCategories, createCategory, refetchCategories } = useCategories();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [expandedCategories, setExpandedCategories] = useState({});
  const [highlightedSubjectId, setHighlightedSubjectId] = useState(null);
  const highlightTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const handleToggleCategory = (key) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleOpenNewSubject = () => {
    setEditingSubject(null);
    setErrorMessage('');
    setIsModalOpen(true);
  };

  const handleEditSubject = (subject) => {
    setEditingSubject(subject);
    setErrorMessage('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSubject(null);
  };

  const handleSaveSubject = async (subjectData) => {
    setErrorMessage('');
    const payload = {
      name: subjectData.name,
      description: subjectData.description ?? null,
      category_id:
        subjectData.category_id === undefined ? null : subjectData.category_id,
    };

    try {
      let savedSubject;
      if (editingSubject) {
        const response = await api.put(`/subjects/${editingSubject.id}`, payload);
        savedSubject = response.data;
        setSubjects((prev) =>
          prev.map((s) => (s.id === editingSubject.id ? savedSubject : s))
        );
      } else {
        const response = await api.post('/subjects/', payload);
        savedSubject = response.data;
        setSubjects((prev) => [...prev, savedSubject]);
      }

      if (savedSubject.category_id !== null && savedSubject.category_id !== undefined) {
        const targetKey = String(savedSubject.category_id);
        setExpandedCategories((prev) => ({
          ...prev,
          [targetKey]: true,
        }));
      }

      setHighlightedSubjectId(savedSubject.id);
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = setTimeout(() => {
        setHighlightedSubjectId(null);
      }, 2500);

      await refetchCategories();
      handleCloseModal();
    } catch (err) {
      setErrorMessage(err.response?.data?.detail || 'Erro ao salvar assunto.');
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
      setErrorMessage('Erro ao excluir assunto.');
    }
  };

  const handleHideSubject = async (subject) => {
    if (!subject?.id) return;
    setErrorMessage('');

    try {
      await api.put(`/subjects/${subject.id}/hide`, { is_hidden: true });
    } catch (err) {
      console.error('Erro ao ocultar assunto:', err);
      setErrorMessage('Erro ao ocultar assunto.');
    }
  };

  const handleHiddenModalFinished = (subjectID) => {
    setSubjects((prev) => prev.filter((s) => s.id !== subjectID));
    setEditingSubject(null);
  };

  const handleEditCategory = (category) => {
    setErrorMessage('');
    setEditingCategory(category);
  };

  const handleUpdateCategory = async (categoryId, name) => {
    setErrorMessage('');
    const response = await api.put(`/categories/${categoryId}`, { name });
    const updated = response.data;

    setCategories((prev) =>
      prev
        .map((c) => (c.id === categoryId ? updated : c))
        .sort((a, b) => a.name.localeCompare(b.name))
    );

    setSubjects((prev) =>
      prev.map((s) =>
        s.category_id === categoryId ? { ...s, category: updated } : s
      )
    );
  };

  const handleDeleteCategory = async (categoryId) => {
    setErrorMessage('');
    await api.delete(`/categories/${categoryId}`);

    setCategories((prev) => prev.filter((c) => c.id !== categoryId));
    setSubjects((prev) =>
      prev.map((s) =>
        s.category_id === categoryId
          ? { ...s, category_id: null, category: null }
          : s
      )
    );

    setExpandedCategories((prev) => {
      const next = { ...prev };
      delete next[String(categoryId)];
      return next;
    });
  };

  return (
    <section className="flex flex-col gap-6 relative">
      <SubjectHeader onCreateClick={handleOpenNewSubject} title="Assuntos" />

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
        categories={categories}
        loading={loading}
        expandedCategories={expandedCategories}
        onToggleCategory={handleToggleCategory}
        onEditCategory={handleEditCategory}
        onEditSubject={handleEditSubject}
        highlightedSubjectId={highlightedSubjectId}
      />

      {isModalOpen && (
        <SubjectModal
          isOpen={isModalOpen}
          initialData={editingSubject}
          categories={categories}
          onCreateCategory={createCategory}
          onSubmit={handleSaveSubject}
          onDelete={handleDeleteSubject}
          onHide={handleHideSubject}
          onHiddenSuccess={handleHiddenModalFinished}
          onClose={handleCloseModal}
        />
      )}

      <CategoryModal
        isOpen={Boolean(editingCategory)}
        category={editingCategory}
        onClose={() => setEditingCategory(null)}
        onSave={handleUpdateCategory}
        onDelete={handleDeleteCategory}
      />
    </section>
  );
}