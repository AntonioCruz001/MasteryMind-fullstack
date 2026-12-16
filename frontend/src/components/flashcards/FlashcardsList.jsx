import { CardContex } from "../../pages/Flashcards";
import FlashcardItem from "./FlashcardItem";

export default function FlashcardsList({ contextValue, flashcards, loading }) {
    return (<CardContex.Provider value={contextValue}>
        <>
            {loading ? (
                <div
                    role="status"
                    aria-live="polite"
                    className="flex flex-col items-center justify-center py-12 gap-3"
                >
                    <div className="w-8 h-8 border-3 border-brandPrimary border-t-transparent rounded-full animate-spin" />
                    <span className="text-stone-500 text-sm font-medium">
                        Carregando flashcards...
                    </span>
                </div>) : flashcards.length === 0 ? (
                    <p className="text-sm text-brandTextMuted text-center py-10 bg-brandCard rounded-2xl border border-gray-100 shadow-sm">
                        Nenhum flashcard encontrado.
                    </p>
                ) : (
                <ul role="list" className="flex flex-col gap-3">
                    {flashcards.map((card) => (
                        <li key={card.id}>
                            <FlashcardItem cardItem={card} />
                        </li>
                    ))}
                </ul>
            )}
        </>
    </CardContex.Provider>

    )
}