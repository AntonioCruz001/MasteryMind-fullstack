import { useMemo, useState } from 'react';
import { useFlashcards } from '../../hooks/useFlashcards';
import { useSubjects } from '../../hooks/useSubjects';
import StatisticsHeader from '../../components/statistics/StatisticsHeader';
import SubjectLevelBlock from '../../components/statistics/SubjectLevelBlock';

export default function Statistics() {
  const { flashcards, loading: loadingFlashcards } = useFlashcards();
  const { subjects, loading: loadingSubjects } = useSubjects();
  const [selectedScope, setSelectedScope] = useState('ALL'); // 'ALL' | 'GERAL' | subject.id

  const loading = loadingFlashcards || loadingSubjects;
  const safeFlashcards = Array.isArray(flashcards) ? flashcards : [];
  const safeSubjects = Array.isArray(subjects) ? subjects : [];

  const cardsBySubjectId = useMemo(() => {
    const map = new Map();
    safeFlashcards.forEach((card) => {
      const key = String(card.subject_id);
      const current = map.get(key) || [];
      current.push(card);
      map.set(key, current);
    });
    return map;
  }, [safeFlashcards]);

  const blocksToRender = useMemo(() => {
    const generalBlock = {
      id: 'GERAL',
      title: 'Geral',
      subtitle: 'Todos os assuntos combinados',
      cards: safeFlashcards,
    };

    const subjectBlocks = safeSubjects.map((sub) => ({
      id: String(sub.id),
      title: sub.name,
      subtitle: sub.description || 'Assunto',
      cards: cardsBySubjectId.get(String(sub.id)) || [],
    }));

    if (selectedScope === 'GERAL') return [generalBlock];
    if (selectedScope === 'ALL') return [generalBlock, ...subjectBlocks];

    return subjectBlocks.filter((block) => block.id === String(selectedScope));
  }, [selectedScope, safeFlashcards, safeSubjects, cardsBySubjectId]);

  const baseTabStyle =
    'px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer select-none shrink-0';
  const inactiveStyle = 'bg-brandNavBg text-brandText hover:bg-brandNavActiveBg hover:text-white';
  const activeStyle = 'bg-brandNavActiveBg text-white font-bold shadow-xs';

  return (
    <section className="flex flex-col gap-5 min-w-0">
      {loading ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center justify-center py-12 gap-3"
        >
          <div className="w-8 h-8 border-3 border-brandPrimary border-t-transparent rounded-full animate-spin" />
          <span className="text-stone-500 text-sm font-medium">
            Carregando Estatísticas...
          </span>
        </div>
      ) : (
        <>
          <StatisticsHeader totalCards={safeFlashcards.length} />

          {/* Filtro rápido: Todos os blocos, só Geral ou um assunto */}
          {/* <nav
            aria-label="Filtro de estatísticas por assunto"
            className="flex flex-row gap-1.5 overflow-x-auto pb-1 w-full"
          >
            <button
              type="button"
              onClick={() => setSelectedScope('ALL')}
              className={`${baseTabStyle} ${selectedScope === 'ALL' ? activeStyle : inactiveStyle}`}
            >
              Todos ({safeSubjects.length + 1})
            </button>

            <button
              type="button"
              onClick={() => setSelectedScope('GERAL')}
              className={`${baseTabStyle} ${selectedScope === 'GERAL' ? activeStyle : inactiveStyle}`}
            >
              Geral ({safeFlashcards.length})
            </button>

            {safeSubjects.map((sub) => {
              const idStr = String(sub.id);
              const count = (cardsBySubjectId.get(idStr) || []).length;
              const isActive = selectedScope === idStr;

              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSelectedScope(idStr)}
                  className={`${baseTabStyle} ${isActive ? activeStyle : inactiveStyle}`}
                >
                  {sub.name} ({count})
                </button>
              );
            })}
          </nav> */}

          {/* Blocos horizontais: Geral + cada Assunto */}
          <div className="flex flex-col gap-4">
            {blocksToRender.map((block) => (
              <SubjectLevelBlock
                key={block.id}
                title={block.title}
                subtitle={block.subtitle}
                cards={block.cards}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}