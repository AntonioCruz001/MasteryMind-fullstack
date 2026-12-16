import Button from '../ui/Button';

export default function FlashcardsHeader({ subjectName, loadingSubject, onCreateClick }) {
    const titleText = loadingSubject
        ? 'Carregando assunto...'
        : (subjectName || 'Assunto não encontrado');

    return <header className="flex justify-between items-center mb-4 gap-3 w-full min-w-0">
        <Button
            to={'/home/subjects'}
            btnType='voltar'
            aria-label="Voltar para categorias"
            className="shrink-0" />

        <h1 className="text-brandText font-bold px-2 text-center min-w-0 wrap-break-word leading-snug">
            {titleText}
        </h1>

        <Button
            type="button"
            onClick={onCreateClick}
            title="+ Novo Flashcard"
            btnType='criar'
            className="shrink-0 text-[0.7rem] sm:text-sm" />
    </header>
}