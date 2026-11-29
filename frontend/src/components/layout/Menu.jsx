import { createPortal } from "react-dom";
import Button from "../ui/Button";

export default function Menu({ isOpen, onClose }) {

    return (createPortal(
        <div className={`fixed left-0 top-0 size-full z-50  ${isOpen ? 'bg-brandMenuDrawer/15' : 'pointer-events-none'} `} onClick={() => onClose()}>
            <div
                onClick={(e) => e.stopPropagation()}
                className={`fixed left-0 top-0 z-50 
                         ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                         transition-transform ease-in-out duration-300 
                         w-1/2 md:w-1/4 h-full  
                         flex flex-col items-center
                         bg-brandMenuDrawer`}>

                <div className="w-full flex flex-row justify-end  ">

                    <Button
                        btnType="close"
                        className="p-2 text-brandTextLight hover:text-brandTextDark active:text-brandTextDark"
                        onClick={() => { onClose(false) }}
                    ></Button>

                </div>


                <div className="w-full ">
                    <ul className=" mt-8 ml-6 flex flex-col gap-3 text-brandTextLight  justify-center items-start">
                        <li className="w-full hover:bg-brandNavHoverBg/50 hover:rounded-sm px-1">Estatísticas</li>
                        <li className="w-full hover:bg-brandNavHoverBg/50 hover:rounded-sm px-1">Calendário</li>
                        <li className="w-full hover:bg-brandNavHoverBg/50 hover:rounded-sm px-1">Metas</li>
                        <li className="w-full hover:bg-brandNavHoverBg/50 hover:rounded-sm px-1">Pontos Fracos</li>
                        <li className="w-full hover:bg-brandNavHoverBg/50 hover:rounded-sm px-1">Histórico</li>
                        <li className="w-full hover:bg-brandNavHoverBg/50 hover:rounded-sm px-1">Testes</li>
                    </ul>
                </div>

            </div>
        </div>, document.getElementById('modal'))
    )
}