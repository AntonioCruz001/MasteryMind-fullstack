import Container from '../../components/layout/Container.jsx';
import Surface from '../../components/layout/Surface';
import Section from '../../components/layout/Section';
import HiddenItems from '../../components/hidden/HiddenItems.jsx'
import { useState, useEffect } from 'react';
import axios from 'axios';
import api from '../../services/api.jsx';
import { useHiddenItems } from '../../hooks/useHiddenItems.js';


export default function Hidden() {

    const {
        hiddenSubjects,
        setHiddenSubjects,
        hiddenCards,
        setHiddenCards,
        loading,
        errorMessage,
        setErrorMessage,
        refetch,
    } = useHiddenItems();


    const handleUnhide = async (item, itemType) => {

        if (!item) return;

        if (itemType === 'subject') {

            const previousSubjects = hiddenSubjects;
            setErrorMessage(false)
            setHiddenSubjects(hiddenSubjects.filter((s) => s.id != item.id))

            try {
                const response = await api.put(`/subjects/${item.id}/hide`, { is_hidden: false })
            } catch (err) {
                console.error('Erro ao salvar o Assunto:', err);
                setHiddenSubjects(previousSubjects)
                setErrorMessage(true)
            }
        }

        if (itemType === 'card') {

            const previousCards = hiddenCards;
            setErrorMessage(false)
            setHiddenCards(hiddenCards.filter((c) => c.id != item.id))

            try {
                const response = await api.put(`/subjects/${item.subject_id}/flashcards/${item.id}/hide`, { is_hidden: false })
            } catch (err) {
                console.error('Erro ao salvar o Card:', err);
                setHiddenCards(previousCards)
                setErrorMessage(true)
            }
        }
    }

    if (loading) {
        return (
            <Container className="py-6">
                <Surface>
                    <p className="text-sm text-brandTextMuted">Carregando itens ocultos...</p>
                </Surface>
            </Container>
        );
    }

    return (
        <Container className="py-6 flex flex-col gap-4">

            {errorMessage && (
                <Surface className="border border-red-200 bg-red-50 text-red-700 text-sm flex items-center justify-between gap-4">
                    <span>Erro ao salvar dados, Atualizar a página?</span>
                    <button
                        type="button"
                        onClick={refetch}
                        className="px-3 py-1 rounded-lg bg-red-700 text-white text-xs font-medium cursor-pointer"
                    >
                        Atualizar
                    </button>
                </Surface>
            )}

            <Section title={"Assuntos Ocultos"} count={hiddenSubjects.length}>
                <Surface className="flex flex-col gap-3">
                    {hiddenSubjects.map((sub) => (
                        <HiddenItems key={sub.id} itemType='subject' item={sub} onUnhide={handleUnhide}>
                        </HiddenItems>
                    ))}
                </Surface>
            </Section>

            <Section title={"Flashcards Ocultados"} count={hiddenCards.length}>
                <Surface className="flex flex-col gap-3">
                    {hiddenCards.map((card) => (
                        <HiddenItems key={card.id} itemType='card' item={card} onUnhide={handleUnhide}>
                        </HiddenItems>
                    ))}
                </Surface>
            </Section>
        </Container>
    )
}