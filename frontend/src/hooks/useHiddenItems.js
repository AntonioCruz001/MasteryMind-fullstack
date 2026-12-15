import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import api from "../services/api";

export function useHiddenItems() {
    const [hiddenSubjects, setHiddenSubjects] = useState([]);
    const [hiddenCards, setHiddenCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState(false);

    const fetchHiddenItems = useCallback(async (externalSignal) => {
        const controller = externalSignal ? null : new AbortController();
        const signal = externalSignal ?? controller.signal;

        try {
            setLoading(true);
            setErrorMessage(false);

            const [subjectsRes, flashcardsRes] = await Promise.all([
                api.get('/subjects', {
                    params: { include_hidden: true },
                    signal,
                }),
                api.get('/flashcards', {
                    params: { include_hidden: true },
                    signal,
                }),
            ]);

            const subjectsList = Array.isArray(subjectsRes.data) ? subjectsRes.data : [];
            const cardsList = Array.isArray(flashcardsRes.data) ? flashcardsRes.data : [];

            const onlyHiddenSubjects = subjectsList.filter((s) => Boolean(s.is_hidden));
            const hiddenSubjectsIds = new Set(onlyHiddenSubjects.map((s) => s.id));

            const onlyIndividuallyHiddenCards = cardsList.filter(
                (c) => Boolean(c.is_hidden) && !hiddenSubjectsIds.has(c.subject_id)
            );

            setHiddenSubjects(onlyHiddenSubjects);
            setHiddenCards(onlyIndividuallyHiddenCards);
        } catch (err) {
            if (axios.isCancel(err) || err?.name === 'CanceledError' || signal?.aborted) {
                return;
            }
            console.error('Erro ao buscar itens ocultos:', err);
            setErrorMessage(true);
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        fetchHiddenItems(controller.signal);

        return () => {
            controller.abort();
        };
    }, [fetchHiddenItems]);

    const refetch = useCallback(() => {
        return fetchHiddenItems();
    }, [fetchHiddenItems]);

    return {
        hiddenSubjects,
        setHiddenSubjects,
        hiddenCards,
        setHiddenCards,
        loading,
        errorMessage,
        setErrorMessage,
        refetch,
    };
}