import Button from "../ui/Button"

export default function SubjectHeader({ onCreateClick, title = 'Categorias', buttonTitle = '+ Nova Categoria', }) {
    return (<header className="flex justify-between items-center mt-2">
        <h2 className="text-2xl font-bold text-brandText">{title}</h2>
        <Button
            type="button"
            onClick={onCreateClick}
            title={buttonTitle}
            btnType="criar"
        />
    </header>)
}
