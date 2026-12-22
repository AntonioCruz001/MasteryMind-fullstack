import { useMemo } from 'react';
import SubjectItem from './SubjectItem';
import Button from '../ui/Button';

export default function SubjectsList({
  subjects = [],
  categories = [],
  loading,
  expandedCategories = {},
  onToggleCategory,
  onEditCategory,
  onEditSubject,
  highlightedSubjectId = null,
}) {
  const { categoryGroups, uncategorizedSubjects } = useMemo(() => {
    const groupsMap = new Map();

    categories.forEach((cat) => {
      groupsMap.set(String(cat.id), {
        id: cat.id,
        name: cat.name,
        subjects: [],
      });
    });

    const uncategorized = [];

    subjects.forEach((sub) => {
      if (sub.category_id === null || sub.category_id === undefined) {
        uncategorized.push(sub);
        return;
      }

      const key = String(sub.category_id);
      if (!groupsMap.has(key)) {
        groupsMap.set(key, {
          id: sub.category_id,
          name: sub.category?.name || 'Categoria',
          subjects: [],
        });
      }
      groupsMap.get(key).subjects.push(sub);
    });

    return {
      categoryGroups: Array.from(groupsMap.values()),
      uncategorizedSubjects: uncategorized,
    };
  }, [subjects, categories]);

  return (
    <section aria-label="Lista de assuntos por categoria" className="flex flex-col gap-4">
      {loading ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center justify-center py-12 gap-3"
        >
          <div className="w-8 h-8 border-3 border-brandPrimary border-t-transparent rounded-full animate-spin" />
          <span className="text-stone-500 text-sm font-medium">
            Carregando Assuntos...
          </span>
        </div>
      ) : subjects.length === 0 && categoryGroups.length === 0 ? (
        <p className="text-gray-500 text-sm text-center py-10 bg-brandCard rounded-2xl border border-gray-100 shadow-sm">
          Nenhum assunto cadastrado. Clique no botão acima para começar!
        </p>
      ) : (
        <>
          {categoryGroups.length > 0 && (
            <ul role="list" className="flex flex-col gap-3">
              {categoryGroups.map((group) => {
                const key = String(group.id);
                const isExpanded = Boolean(expandedCategories[key]);

                return (
                  <li
                    key={key}
                    className={`rounded-2xl border transition-colors overflow-hidden ${
                      isExpanded
                        ? 'border-brandNavBorder/50 bg-brandPrimaryLight/70'
                        : 'border-brandBorder bg-transparent'
                    }`}
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => onToggleCategory(key)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onToggleCategory(key);
                        }
                      }}
                      aria-expanded={isExpanded}
                      className={`w-full flex items-center justify-between px-4 py-3.5 cursor-pointer transition-colors ${
                        isExpanded
                          ? 'bg-brandNavBg text-brandNavActiveText'
                          : 'bg-brandPrimaryLight text-brandText hover:bg-brandPrimaryLight/80'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <svg
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isExpanded ? 'rotate-90' : ''
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                        <span className="font-bold text-base truncate">
                          {group.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                            isExpanded
                              ? 'bg-white/20 text-white'
                              : 'bg-brandPrimary/15 text-brandPrimary'
                          }`}
                        >
                          {group.subjects.length}{' '}
                          {group.subjects.length === 1 ? 'assunto' : 'assuntos'}
                        </span>

                        {onEditCategory && (
                          <Button
                            btnType="gear"
                            aria-label={`Editar categoria ${group.name}`}
                            className={`w-7 h-7 flex justify-center items-center rounded-lg ${
                              isExpanded
                                ? 'bg-white/15 hover:bg-white/25'
                                : 'bg-white/70 hover:bg-white'
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onEditCategory({ id: group.id, name: group.name });
                            }}
                          />
                        )}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="p-3 pl-4 border-l-4 border-brandPrimary/50 flex flex-col gap-2.5">
                        {group.subjects.length === 0 ? (
                          <p className="text-xs text-brandTextMuted py-2">
                            Nenhum assunto nesta categoria ainda.
                          </p>
                        ) : (
                          group.subjects.map((subject) => (
                            <SubjectItem
                              key={subject.id}
                              subject={subject}
                              onEdit={onEditSubject}
                              highlighted={subject.id === highlightedSubjectId}
                            />
                          ))
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {uncategorizedSubjects.length > 0 && (
            <ul role="list" className="flex flex-col gap-3">
              {uncategorizedSubjects.map((subject) => (
                <li key={subject.id}>
                  <SubjectItem
                    subject={subject}
                    onEdit={onEditSubject}
                    highlighted={subject.id === highlightedSubjectId}
                  />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}