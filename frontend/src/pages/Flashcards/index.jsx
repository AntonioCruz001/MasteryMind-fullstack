import { useState, createContext, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useCurrentTime } from '../../hooks/useCurrentTime';
import { useFlashcards } from '../../hooks/useFlashcards';
import { useSubjects } from '../../hooks/useSubjects';
import { cardParaRevisar } from '../../functions/IsAvailable';
import FlashcardItem from '../../components/flashcards/FlashcardItem';
import FlashcardModal from '../../components/flashcards/FlashcardModal';
import Button from '../../components/ui/Button';
import api from '../../services/api';

export const CardContex = createContext([]);

export default function Flashcards() {
    const { subjectId } = useParams();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCard, setEditingCard] = useState(null);

    const [errorMessage, setErrorMessage] = useState(false);
    const [movedNotice, setMovedNotice] = useState(null); // { id, text }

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

    const handleHideCard = async (cardOrId) => {
        const cardObj = typeof cardOrId === 'object' && cardOrId !== null
            ? cardOrId
            : flashcardsArray.find((c) => c.id === cardOrId) || editingCard;

        const targetCardId = cardObj?.id ?? cardOrId;
        const targetSubjectId = cardObj?.subject_id ?? subjectId;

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
    };

    const handleHiddenModalFinished = (cardId) => {
        setFlashcardsArray((prev) => prev.filter((c) => c.id !== cardId));
        setEditingCard(null);
        setMovedNotice({ id: cardId, text: `Movido para 'Ocultados'` });
    };

    const ctx = {
        subjectId: subjectId,
        setModal: setIsModalOpen,
        setEdit: setEditingCard,
        setReset_card: setReset_card,
        reviewCard: handleReview,
        setCardFeedbackActive: markCardFeedback,
        movedNotice,
    };

    return (
        <div>
            {/* CABEÇALHO */}
            <div className="flex justify-between items-center mb-4 gap-3 w-full min-w-0">
                <Button
                    to="/home/subjects"
                    btnType="voltar"
                    className="shrink-0"
                />

                <h3 className="text-brandText font-bold px-2 text-center min-w-0 wrap-break-word leading-snug">
                    {loadingSubjects ? '' : (subjectAtual?.name || 'Assunto não encontrado')}
                </h3>

                <Button
                    onClick={() => {
                        setEditingCard(null);
                        setIsModalOpen(true);
                    }}
                    title="+ Novo Flashcard"
                    btnType="criar"
                    className="shrink-0 text-[0.7rem] sm:text-sm"
                />
            </div>

            {errorMessage && (
                <div className="mb-3 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                    Erro ao salvar dados, Atualizar a página?
                </div>
            )}

            {movedNotice && (
                <div className="mb-3 px-3 py-2 rounded-lg bg-stone-100 border border-stone-200 text-brandText text-sm flex items-center justify-between">
                    <span>{movedNotice.text}</span>
                    <button
                        type="button"
                        onClick={() => setMovedNotice(null)}
                        className="text-xs text-stone-500 hover:text-brandText cursor-pointer"
                    >
                        Fechar
                    </button>
                </div>
            )}

            {/* ARRAY DE FLASHCARDS */}
            <CardContex.Provider value={ctx}>
                <div className="flex flex-col gap-3">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-12 gap-3">
                            <div className="w-8 h-8 border-3 border-brandPrimary border-t-transparent rounded-full animate-spin" />
                            <span className="text-stone-500 text-sm font-medium">Carregando flashcards...</span>
                        </div>
                    ) : sortedFlashcards.length === 0 ? (
                        <div>Nenhum Flashcard encontrado!</div>
                    ) : (
                        sortedFlashcards.map((card) => (
                            <FlashcardItem cardItem={card} key={card.id} />
                        ))
                    )}
                </div>
            </CardContex.Provider>

            {isModalOpen && (
                <FlashcardModal
                    isOpen={isModalOpen}
                    initialData={editingCard}
                    onSubmit={handleSaveCard}
                    onDelete={handleDeleteCard}
                    onReset={handleResetCard}
                    onHide={handleHideCard}
                    onHiddenSuccess={handleHiddenModalFinished}
                    onClose={() => {
                        setIsModalOpen(false);
                        setEditingCard(null);
                    }}
                />
            )}
        </div>
    );
}