import { useEffect, useState } from 'react';
import Container from '../../components/layout/Container.jsx';
import Surface from '../../components/layout/Surface';
import Section from '../../components/layout/Section';
import HiddenItems from '../../components/hidden/HiddenItems';
import api from '../../services/api.jsx';

export default function Hidden() {
    const [hiddenSubjects, setHiddenSubjects] = useState([]);
    const [hiddenCards, setHiddenCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState(false);

    useEffect(() => {
        let active = true;

        async function fetchHiddenItems() {
            try {
                setLoading(true);
                setErrorMessage(false);

                const [subjectsRes, flashcardsRes] = await Promise.all([
                    api.get('/subjects/', { params: { include_hidden: true } }),
                    api.get('/flashcards/', { params: { include_hidden: true } }),
                ]);

                if (!active) return;

                const subjectsList = Array.isArray(subjectsRes.data) ? subjectsRes.data : [];
                const cardsList = Array.isArray(flashcardsRes.data) ? flashcardsRes.data : [];

                const onlyHiddenSubjects = subjectsList.filter((s) => Boolean(s.is_hidden));
                const hiddenSubjectIds = new Set(onlyHiddenSubjects.map((s) => s.id));

                const onlyIndividuallyHiddenCards = cardsList.filter(
                    (c) => Boolean(c.is_hidden) && !hiddenSubjectIds.has(c.subject_id)
                );

                setHiddenSubjects(onlyHiddenSubjects);
                setHiddenCards(onlyIndividuallyHiddenCards);
            } catch (err) {
                console.error('Erro ao buscar itens ocultos:', err);
                if (active) {
                    setErrorMessage(true);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        fetchHiddenItems();

        return () => {
            active = false;
        };
    }, []);

    const handleUnhide = async (item, itemType) => {
        if (!item) return;

        if (itemType === 'subject') {
            const previousSubjects = hiddenSubjects;
            setErrorMessage(false);
            setHiddenSubjects((prev) => prev.filter((s) => s.id !== item.id));

            try {
                await api.put(`/subjects/${item.id}/hide`, { is_hidden: false });
            } catch (err) {
                console.error('Erro ao salvar o Assunto:', err);
                setHiddenSubjects(previousSubjects);
                setErrorMessage(true);
            }
            return;
        }

        if (itemType === 'card') {
            const previousCards = hiddenCards;
            setErrorMessage(false);
            setHiddenCards((prev) => prev.filter((c) => c.id !== item.id));

            try {
                await api.put(
                    `/subjects/${item.subject_id}/flashcards/${item.id}/hide`,
                    { is_hidden: false }
                );
            } catch (err) {
                console.error('Erro ao salvar o Card:', err);
                setHiddenCards(previousCards);
                setErrorMessage(true);
            }
        }
    };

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
                <Surface className="border border-red-200 bg-red-50 text-red-700 text-sm">
                    Erro ao salvar dados, Atualizar a página?
                </Surface>
            )}

            <Section title="Assuntos ocultos" count={hiddenSubjects.length}>
                <Surface className="flex flex-col gap-3">
                    {hiddenSubjects.map((sub) => (
                        <HiddenItems
                            key={sub.id}
                            itemType="subject"
                            item={sub}
                            onUnhide={handleUnhide}
                        />
                    ))}
                </Surface>
            </Section>

            <Section title="Flashcards ocultos" count={hiddenCards.length}>
                <Surface className="flex flex-col gap-3">
                    {hiddenCards.map((card) => (
                        <HiddenItems
                            key={card.id}
                            itemType="card"
                            item={card}
                            onUnhide={handleUnhide}
                        />
                    ))}
                </Surface>
            </Section>
        </Container>
    );
}