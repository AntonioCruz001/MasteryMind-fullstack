export default function StatisticsHeader({ totalCards }) {
  return (
    <header className="flex justify-between items-center bg-brandCard p-4 rounded-2xl border border-brandBorder shadow-xs">
      <div className="min-w-0">
        <h2 className="text-xl font-bold text-brandText">Estatísticas</h2>
        <p className="text-xs text-brandTextMuted">
          Progresso dos seus flashcards por nível e assunto
        </p>
      </div>

      <div className="text-right bg-brandPrimary/5 px-3.5 py-1.5 rounded-xl border border-brandPrimary/10 shrink-0">
        <span className="text-2xl font-extrabold text-brandPrimary">{totalCards}</span>
        <p className="text-[10px] uppercase tracking-wider font-semibold text-brandTextMuted whitespace-nowrap">
          Total de Cards
        </p>
      </div>
    </header>
  );
}