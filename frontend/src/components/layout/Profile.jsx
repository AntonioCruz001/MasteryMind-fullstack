import { createPortal } from "react-dom";
import profileDefaultImage from '../../assets/profile/profile-default.svg';
import Button from "../ui/Button";

export default function Profile({ isOpen, onClose, onHandleLogout }) {

    return (createPortal(
        <div className={`fixed left-0 top-0 z-50 size-full ${isOpen ? 'bg-brandProfileDrawer/15' : 'pointer-events-none'}`}
            onClick={() => onClose()}>
            <div
                onClick={(e) => e.stopPropagation()}
                className={`fixed right-0 z-50
                        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
                        transition-transform duration-300 ease-in-out
                        w-1/2 md:w-1/4 h-full  
                        flex flex-col items-center
                        bg-brandProfileDrawer`}>

                <div className="w-full flex flex-row justify-start text-zinc-300 ">

                    <Button
                        btnType="close"
                        className="p-2"
                        onClick={() => { onClose(false) }}
                    ></Button>

                </div>

                <img src={profileDefaultImage} alt="Imagem de perfil" className="w-20 h-20 rounded-full" />

                <span>Nome</span>

                <div className="w-full">
                    <ul className=" mt-8 ml-6 flex flex-col gap-3 text-brandText justify-center items-start">
                        <li className="w-full hover:bg-brandNavHoverBg hover:rounded-sm px-1">Conta</li>
                        <li className="w-full hover:bg-brandNavHoverBg hover:rounded-sm px-1">Tema</li>
                        <li className="w-full hover:bg-brandNavHoverBg hover:rounded-sm px-1">Preferências</li>
                        <li className="w-full hover:bg-brandNavHoverBg hover:rounded-sm px-1">Exportar / Backup</li>
                        <li className="w-full hover:bg-brandNavHoverBg hover:rounded-sm px-1">Ajuda</li>
                        <li className="w-full hover:bg-brandNavHoverBg hover:rounded-sm px-1">Configurações</li>
                        <Button
                            onClick={() => onHandleLogout()}
                            title={'Sair'}
                            btnType={'sair'}
                            className="bg-teal-700 hover:bg-teal-800 text-xs py-1.5 px-3 mt-4"
                        />
                    </ul>
                </div>


            </div>
        </div>, document.getElementById('modal')
    ))
}