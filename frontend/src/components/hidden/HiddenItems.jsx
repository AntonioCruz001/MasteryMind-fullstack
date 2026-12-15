export default function HiddenItems({ itemType, item, onUnhide }) {
    const unhideButtonClass =
        'shrink-0 text-xs sm:text-sm font-medium cursor-pointer bg-amber-200/80 hover:bg-amber-300/80 active:scale-95 text-stone-800 hover:text-stone-950 px-3.5 py-2 rounded-xl border border-amber-300/90 shadow-xs transition-all';

    return (
        <div>
            {itemType == 'subject' && (
                <div className="flex flex-row items-center justify-between rounded-2xl shadow-sm gap-4 p-4 bg-amber-100 hover:scale-[1.01] transition-all">
                    <h1
                        title={item.name}
                        className="font-semibold text-brandText min-w-0 line-clamp-1"
                    >
                        {item.name}
                    </h1>
                    <button
                        type="button"
                        className={unhideButtonClass}
                        onClick={() => onUnhide(item, itemType)}
                    >
                        Reexibir
                    </button>
                </div>
            )}

            {itemType == 'card' && (
                <div className="flex flex-row items-center justify-between rounded-2xl shadow-sm gap-4 p-4 bg-amber-100 hover:scale-[1.01] transition-all">
                    <p
                        title={item.front}
                        className="text-brandText min-w-0 line-clamp-2"
                    >
                        {item.front}
                    </p>
                    <button
                        type="button"
                        className={unhideButtonClass}
                        onClick={() => onUnhide(item, itemType)}
                    >
                        Reexibir
                    </button>
                </div>
            )}
        </div>
    );
}