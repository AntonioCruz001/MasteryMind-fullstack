export default function HiddenItems({ itemType, item, onUnhide }) {
    return (<div className="" onClick={() => onUnhide(item, itemType)}>
        
        {itemType == 'subject' &&
            //substituir tamanho de card por classes de flashcards
            <div className="tamanho de card">
                <h1>{item.name}</h1>
            </div>
        }

        {itemType == 'card' && <div className="tamanho de card">
            <p>{item.front}</p>
        </div>}
        
    </div>)
}