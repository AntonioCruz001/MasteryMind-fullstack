import SubjectItem from './SubjectItem';

export default function SubjectsList({
    subjects,
    loading,
    onEditSubject,
}) {
    return (
        <section aria-label="Lista de categorias" className="flex flex-col gap-3">
            {loading ? (
                <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-center justify-center py-12 gap-3"
                >
                    <div className="w-8 h-8 border-3 border-brandPrimary border-t-transparent rounded-full animate-spin" />
                    <span className="text-stone-500 text-sm font-medium">
                        Carregando Categorias...
                    </span>
                </div>
            ) : subjects.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-10 bg-brandCard rounded-2xl border border-gray-100 shadow-sm">
                    Nenhuma categoria cadastrada. Clique no botão acima para começar!
                </p>
            ) : (
                <ul role="list" className="grid grid-cols-1 gap-4">
                    {subjects.map((subject) => (
                        <li key={subject.id}>
                            <SubjectItem
                                subject={subject}
                                onEdit={onEditSubject}
                            />
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}