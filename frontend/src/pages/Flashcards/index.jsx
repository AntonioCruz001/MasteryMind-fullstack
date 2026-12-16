import { useState, createContext, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useCurrentTime } from '../../hooks/useCurrentTime';
import { useFlashcards } from '../../hooks/useFlashcards';
import { useSubjects } from '../../hooks/useSubjects';
import { cardParaRevisar } from '../../functions/IsAvailable';
import FlashcardModal from '../../components/flashcards/FlashcardModal';
import FlashcardsHeader from '../../components/flashcards/FlashcardsHeader';
import FlashcardsList from '../../components/flashcards/FlashcardsList';
import api from '../../services/api';

export const CardContex = createContext([]);

export default function Flashcards() {
    const { subjectId } = useParams();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCard, setEditingCard] = useState(null);

    const [errorMessage, setErrorMessage] = useState(false);
    // const [movedNotice, setMovedNotice] = useState(null); // { id, text }

    const currentTime = useCurrentTime(5000);

    const { flashcards: flashcardsArray, setFlashcards: setFlashcardsArray, loading } = useFlashcards(subjectId);
    const { subject: subjectAtual, loading: loadingSubjects } = useSubjects(subjectId);

    const [reset_card, setReset_card] = useState(false);
    const [feedbackCardIds, setFeedbackCardIds] = useState([]);

    const markCardFeedback = (cardId, isActive) => {
        setFeedbackCardIds((prev) => {
            if (isActive) {
                return prev.includes(cardId) ? prev : [...prev, cardId];
            }
            return prev.filter((id) => id !== cardId);
        });
    };

    const sortedFlashcards = useMemo(() => {
        return [...flashcardsArray].sort((a, b) => {
            const aHold = feedbackCardIds.includes(a.id);
            const bHold = feedbackCardIds.includes(b.id);

            const aAvailable = aHold || cardParaRevisar(a, currentTime, false);
            const bAvailable = bHold || cardParaRevisar(b, currentTime, false);

            if (aAvailable === bAvailable) return 0;
            return aAvailable ? -1 : 1;
        });
    }, [flashcardsArray, currentTime, feedbackCardIds]);

    const handleSaveCard = async (cardData) => {
        try {
            if (editingCard) {
                const response = await api.put(`/subjects/${subjectId}/flashcards/${editingCard.id}`, {
                    front: cardData.front,
                    back: cardData.back,
                });

                setFlashcardsArray((prev) =>
                    prev.map((card) => (card.id === editingCard.id ? response.data : card))
                );
            } else {
                const response = await api.post(`/subjects/${subjectId}/flashcards`, {
                    front: cardData.front,
                    back: cardData.back,
                });

                setFlashcardsArray((prevCards) => [...prevCards, response.data]);
            }

            setIsModalOpen(false);
            setEditingCard(null);
        } catch (err) {
            console.error('Erro ao salvar o flashcard:', err);
        }
    };

    const handleDeleteCard = async (cardId) => {
        const targetId = cardId || editingCard?.id;
        if (!targetId) return;

        try {
            await api.delete(`/subjects/${subjectId}/flashcards/${targetId}`);
            setFlashcardsArray((prev) => prev.filter((card) => card.id !== targetId));
            setIsModalOpen(false);
            setEditingCard(null);
        } catch (err) {
            console.error('Erro ao apagar o flashcard:', err);
        }
    };

    const handleReview = async (cardId, resultado) => {
        if (!cardId) return null;

        try {
            const response = await api.post(
                `/subjects/${subjectId}/flashcards/${cardId}/review`,
                { result: resultado }
            );
            const cardUpdated = response.data;

            setFlashcardsArray((prev) =>
                prev.map((card) => (card.id === cardId ? cardUpdated : card))
            );

            return cardUpdated;
        } catch (error) {
            console.log('Erro ao revisar o card: ', error);
            return null;
        }
    };

    const handleResetCard = async (cardId) => {
        if (!cardId) return;

        try {
            const response = await api.put(`/subjects/${subjectId}/flashcards/${cardId}/reset`, {});
            const resetedCard = response.data;

            setFlashcardsArray((prev) =>
                prev.map((card) => (card.id === cardId ? resetedCard : card))
            );
        } catch (error) {
            console.log('Erro ao resetar o card: ', error);
        }
    };

    const handleHideCard = async (card) => {
        const targetCardId = card?.id;
        const targetSubjectId = card?.subject_id ?? subjectId;

        if (!targetCardId || !targetSubjectId) return;

        setErrorMessage(false);

        try {
            await api.put(
                `/subjects/${targetSubjectId}/flashcards/${targetCardId}/hide`,
                { is_hidden: true }
            );
        } catch (err) {
            console.log('Erro ao ocultar card:', err);
            setErrorMessage(true);
        }
    }


    const handleHiddenModalFinished = (cardId) => {
        setFlashcardsArray((prev) => prev.filter((c) => c.id !== cardId));
        setEditingCard(null);
    };

    const handleOpenNewCardModal = () => {
        setEditingCard(null); setIsModalOpen(true);
    }

    const handleCloseCardModal = () => {
        setIsModalOpen(false); setEditingCard(null);
    }

    const ctx = {
        subjectId: subjectId,
        setModal: setIsModalOpen,
        setEdit: setEditingCard,
        setReset_card: setReset_card,
        reviewCard: handleReview,
        setCardFeedbackActive: markCardFeedback
    };

    return (
        <section className="flex flex-col gap-2">
            <FlashcardsHeader subjectName={subjectAtual?.name} loadingSubject={loadingSubjects} onCreateClick={handleOpenNewCardModal} />

            {errorMessage && (
                <div
                    role="alert"
                    className="mb-3 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm"
                >
                    Erro ao salvar dados. Atualizar a página?
                </div>
            )}

            <FlashcardsList contextValue={ctx} flashcards={sortedFlashcards} loading={loading} />

            {isModalOpen && (
                <FlashcardModal
                    isOpen={isModalOpen}
                    initialData={editingCard}
                    onSubmit={handleSaveCard}
                    onDelete={handleDeleteCard}
                    onReset={handleResetCard}
                    onHide={handleHideCard}
                    onHiddenSuccess={handleHiddenModalFinished}
                    onClose={handleCloseCardModal}
                />
            )}
        </section>
    );
}