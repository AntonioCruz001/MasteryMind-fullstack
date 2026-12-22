import { useState, useEffect, useRef } from "react";
import { createPortal } from 'react-dom';
import Button from '../ui/Button';
import api from "../../services/api";

export default function SubjectModal({ isOpen, onClose, onSubmit, onDelete, onHide, onHiddenSuccess, initialData = null }) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [deleteCautionToast, setDeleteCautionToast] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const [isClosingToHide, setIsClosingToHide] = useState(false);

    const CATEGORIES = ["Nenhuma", "Português", "Direito", "Matemática"];

    const [category, setCategory] = useState("Nenhuma"); // Valor do combobox
    const [categoryInputValue, setCategoryInputValue] = useState("");
    const [isEditingNewCategory, setIsEditingNewCategory] = useState(false);

    const hideTimerRef = useRef(null);

    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '');
            setDescription(initialData.description || '');
            setIsHidden(Boolean(initialData.is_hidden));
        } else {
            setName('');
            setDescription('');
            setIsHidden(false);
        }

        setIsClosingToHide(false);
        setDeleteCautionToast(false);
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
        onSubmit({ name, description });
        onClose();
    };

    const handleDelete = () => {
        if (initialData && onDelete) {
            onDelete(initialData.id);
            setDeleteCautionToast(false);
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

        // 2. Espera 1 segundo, fecha o modal e avisa que foi movido para ocultados
        hideTimerRef.current = setTimeout(() => {
            setIsClosingToHide(false);
            onClose();
            if (onHiddenSuccess) {
                onHiddenSuccess(initialData.id);
            }
        }, 1000);
    };

    // Simulação de salvamento / Apagar deppois
    const handleSaveCategory = () => {
        const trimmed = categoryInputValue.trim();
        if (!trimmed) return;

        setCategory(trimmed);
        setCategoryInputValue("");
        setIsEditingNewCategory(false);
    };



    return createPortal(
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="relative overflow-hidden bg-brandCard rounded-xl p-6 w-full max-w-md shadow-lg">

                {isClosingToHide && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center bg-brandCard/80 backdrop-blur-xs p-6">
                        <div className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-white/95 px-4 py-3 shadow-md text-brandText">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-5 h-5 shrink-0 text-stone-700"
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
                            <span className="text-sm font-semibold">
                                Movido para ocultados
                            </span>
                        </div>
                    </div>
                )}

                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-brandText">
                        {initialData ? 'Editar Categoria' : 'Nova Categoria'}
                    </h2>

                    {initialData && onHide && (
                        <div className="flex items-center gap-2">
                            {(isClosingToHide || isHidden) && (
                                <span className="text-xs font-medium text-brandText bg-stone-100 border border-stone-200 px-2.5 py-1 rounded-full">
                                    Movido para ocultados
                                </span>
                            )}

                            <button
                                type="button"
                                onClick={handleHideClick}
                                disabled={isClosingToHide}
                                aria-label={isClosingToHide ? 'Movido para ocultados' : 'Ocultar categoria'}
                                className="group relative p-2 rounded-lg border border-gray-300 text-brandText hover:bg-stone-100 disabled:opacity-70 cursor-pointer"
                            >
                                <span
                                    role="tooltip"
                                    className="pointer-events-none absolute top-full right-0 mt-1.5 z-30 whitespace-nowrap rounded-md bg-stone-800 px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100"
                                >
                                    {isClosingToHide ? 'Movido para ocultados' : 'Ocultar categoria'}
                                </span>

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
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-brandText">Nome do Assunto</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ex: Informática, Inglês..."
                            className="w-full p-2.5 border border-gray-300 rounded-lg text-sm bg-gray-50 text-brandText focus:outline-none focus:ring-2 focus:ring-brandPrimary"
                            required
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="category-select"
                            className="block text-sm font-medium mb-1 text-brandText"
                        >
                            Categoria
                        </label>

                        {/* Combobox (select) no lugar de <div>{category}</div> */}
                        <select
                            id="category-select"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full p-2.5 mb-2 border border-gray-300 rounded-lg text-sm bg-gray-50 text-brandText focus:outline-none focus:ring-2 focus:ring-brandPrimary"
                        >
                            {CATEGORIES.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                            {/* Garante que uma categoria recém-criada continue selecionada no <select> */}
                            {!CATEGORIES.includes(category) && (
                                <option value={category}>{category}</option>
                            )}
                        </select>

                        <div className="flex gap-2 items-center">
                            <input
                                type="text"
                                value={categoryInputValue}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setCategoryInputValue(value);
                                    setIsEditingNewCategory(value.trim().length > 0);
                                }}
                                placeholder="Criar nova categoria..."
                                className="flex-1 p-2.5 border border-gray-300 rounded-lg text-sm bg-gray-50 text-brandText focus:outline-none focus:ring-2 focus:ring-brandPrimary"
                            />

                            {isEditingNewCategory && (
                                <Button
                                    btnType="criar"
                                    type="button"
                                    className="bg-sky-500"
                                    title="Ok"
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={handleSaveCategory}
                                />
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-brandText">Descrição (opcional)</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full p-2.5 border border-gray-300 rounded-lg resize-none h-24 text-sm bg-gray-50 text-brandText focus:outline-none focus:ring-2 focus:ring-brandPrimary"
                        />
                    </div>

                    {deleteCautionToast && (
                        <div className="flex flex-col gap-2 bg-red-50 p-3 rounded-lg border border-red-200">
                            <span className="text-xs text-red-700 font-semibold leading-relaxed">
                                ⚠️ Ao excluir um assunto, todos os cards relacionados também serão excluídos.
                            </span>
                            <div className="flex justify-end gap-2 pt-1">
                                <Button
                                    type="button"
                                    btnType="editar"
                                    title="Não"
                                    className="text-xs py-1 px-3"
                                    onClick={() => setDeleteCautionToast(false)}
                                />
                                <Button
                                    type="button"
                                    btnType="excluir"
                                    title="Sim, Excluir"
                                    className="text-xs py-1 px-3"
                                    onClick={handleDelete}
                                />
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
                        {initialData && onDelete && (
                            <Button
                                type="button"
                                btnType="excluir"
                                title="Excluir"
                                onClick={() => setDeleteCautionToast(true)}
                            />
                        )}

                        <Button
                            type="button"
                            btnType="cancelar"
                            className="bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-4 rounded-lg text-sm font-bold"
                            onClick={onClose}
                            title="Cancelar"
                        />
                        <Button
                            type="submit"
                            btnType="criar"
                            title="Salvar"
                        />
                    </div>
                </form>
            </div>
        </div>,
        document.getElementById('modal')
    );
}