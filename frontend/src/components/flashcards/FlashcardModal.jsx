import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Button from '../ui/Button';

export default function FlashcardModal({
    isOpen,
    onClose,
    onSubmit,
    onDelete,
    onReset,
    onHide,
    onHiddenSuccess,
    initialData = null,
}) {
    const [front, setFront] = useState('');
    const [back, setBack] = useState('');
    const [level, setLevel] = useState('');
    const [isHidden, setIsHidden] = useState(false);
    const [isClosingToHide, setIsClosingToHide] = useState(false);

    const [resetCautionToast, setResetCautionToast] = useState(false);
    const hideTimerRef = useRef(null);

    useEffect(() => {
        if (initialData) {
            setFront(initialData.front || '');
            setBack(initialData.back || '');
            setLevel(initialData.level || '');
            setIsHidden(Boolean(initialData.is_hidden));
        } else {
            setFront('');
            setBack('');
            setLevel('');
            setIsHidden(false);
        }

        setIsClosingToHide(false);
        setResetCautionToast(false);
    }, [initialData, isOpen]);

    useEffect(() => {
        return () => {
            if (hideTimerRef.current) {
                clearTimeout(hideTimerRef.current);
            }
        };
    }, []);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ front, back });
        onClose();
    };

    const handleDelete = () => {
        if (initialData && onDelete) {
            onDelete(initialData.id);
            onClose();
        }
    };

    const handleReset = (e) => {
        e.preventDefault();
        if (initialData && onReset) {
            onReset(initialData.id);
            setResetCautionToast(false);
            onClose();
        }
    };

    const handleHideClick = async (e) => {
        e.preventDefault();
        if (!initialData || isClosingToHide) return;

        // 1. Mostra olho fechando imediatamente
        setIsClosingToHide(true);
        setIsHidden(true);

        if (onHide) {
            await onHide(initialData);
        }

        // 2. Espera 1 segundo, fecha o modal e avisa para exibir "Movida para ocultados"
        hideTimerRef.current = setTimeout(() => {
            setIsClosingToHide(false);
            onClose();
            if (onHiddenSuccess) {
                onHiddenSuccess(initialData.id);
            }
        }, 1000);
    };

    return createPortal(
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-brandCard rounded-xl p-6 w-full max-w-md shadow-lg">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-brandText">
                        {initialData ? 'Editar Flashcard' : 'Novo Flashcard'}
                    </h2>

                    {initialData && onHide && (
                        <button
                            type="button"
                            onClick={handleHideClick}
                            disabled={isClosingToHide}
                            title={isClosingToHide ? 'Ocultando...' : 'Ocultar flashcard'}
                            aria-label={isClosingToHide ? 'Ocultando flashcard' : 'Ocultar flashcard'}
                            className="p-2 rounded-lg border border-gray-300 text-brandText hover:bg-stone-100 disabled:opacity-70 cursor-pointer"
                        >
                            {isClosingToHide || isHidden ? (
                                /* Olho fechando / fechado */
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-5 h-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                    <line x1="1" y1="1" x2="23" y2="23" />
                                </svg>
                            ) : (
                                /* Olho aberto */
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-5 h-5"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                            )}
                        </button>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-brandText">Frente (Pergunta)</label>
                        <textarea
                            value={front}
                            onChange={(e) => setFront(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-lg resize-none h-20 text-brandText focus:outline-none focus:ring-2 focus:ring-brandPrimary"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-brandText">Verso (Resposta)</label>
                        <textarea
                            value={back}
                            onChange={(e) => setBack(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded-lg resize-none h-20 text-brandText focus:outline-none focus:ring-2 focus:ring-brandPrimary"
                            required
                        />
                    </div>

                    <div className="flex justify-start gap-2 pt-2">
                        {initialData && onReset && (
                            <div className="flex flex-col gap-1 w-68">
                                <div className="flex justify-between items-center p-2 px-1 py-1">
                                    <span className="text-sm text-brandText">
                                        {`Level atual: ${level ? level : '0'}`}
                                    </span>
                                    {level > 0 && (
                                        <Button
                                            type="button"
                                            btnType="editar"
                                            title="Resetar Level"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setResetCautionToast(true);
                                            }}
                                        />
                                    )}
                                </div>

                                {resetCautionToast && (
                                    <div className="flex items-center justify-between gap-2 bg-red-50 p-2 rounded-lg px-1 py-1">
                                        <span className="text-xs text-red-700 font-medium">
                                            Deseja mesmo resetar?
                                        </span>
                                        <Button
                                            type="button"
                                            btnType="excluir"
                                            title="Não"
                                            onClick={() => setResetCautionToast(false)}
                                        />
                                        <Button
                                            type="button"
                                            btnType="excluir"
                                            title="Sim"
                                            onClick={handleReset}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        {initialData && onDelete && (
                            <Button
                                type="button"
                                btnType="excluir"
                                onClick={handleDelete}
                            >
                                Excluir
                            </Button>
                        )}
                        <Button
                            type="button"
                            btnType="cancelar"
                            onClick={onClose}
                        >
                            Cancelar
                        </Button>
                        <Button
                            type="submit"
                            btnType="criar"
                        >
                            Salvar
                        </Button>
                    </div>
                </form>
            </div>
        </div>,
        document.getElementById('modal')
    );
}