import { createPortal } from "react-dom";
import Button from "../ui/Button";
import { NavLink } from "react-router-dom";
import MenuNavLink from "./MenuNavLink";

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
                        
                        <MenuNavLink to="/home/statistics" onClose={onClose}>Estatísticas</MenuNavLink>
                        <MenuNavLink to="/" onClose={onClose}>Calendário</MenuNavLink>
                        <MenuNavLink to="/" onClose={onClose}>Metas</MenuNavLink>
                        <MenuNavLink to="/" onClose={onClose}>Pontos Fracos</MenuNavLink>
                        <MenuNavLink to="/" onClose={onClose}>Histórico</MenuNavLink>
                        <MenuNavLink to="/home/tests" onClose={onClose}>Testes</MenuNavLink>

                        <MenuNavLink to="/home/hidden" onClose={onClose} > Ocultados </MenuNavLink>

                    </ul>
                </div>

            </div>
        </div>, document.getElementById('modal'))
    )
}