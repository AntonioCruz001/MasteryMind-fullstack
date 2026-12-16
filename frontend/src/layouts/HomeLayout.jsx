import { useContext, useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Container from "../components/layout/Container";
import NavTabs from '../components/ui/NavTabs'
import AuthContext from '../contexts/AuthContext'
import profileDefaultImage from '../assets/profile/profile-default.svg';

import Menu from "../components/layout/Menu";
import Profile from "../components/layout/Profile";

export default function HomeLayout() {
    const [isMenuModalOpen, setIsMenuModalOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleOpenMenu = () => {
        setIsProfileOpen(false);
        setIsMenuModalOpen(true);
    }

    const handleOpenProfile = () => {
        setIsMenuModalOpen(false);
        setIsProfileOpen(true);
    }

    return (
        <div className="min-h-screen flex flex-col bg-brandBg text-brandText">
            {/* Cabeçalho Responsivo */}
            <header className="bg-brandPrimary h-14 flex justify-between items-center px-4 shadow-sm">

                {/* Bloco Esquerdo: Menu, Logótipo e NavTabs no Desktop */}
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                        <button
                            className="text-white  text-xl px-2 
                            focus:outline-none cursor-pointer p-1 
                            hover:bg-teal-700 rounded-sm
                            active:bg-teal-700 active:scale-85
                            transition-all duration-150 touch-manipulation select-none"
                            onClick={() => handleOpenMenu()}
                            aria-label="Abrir menu"
                        >
                            ☰
                        </button>
                        <span className="text-white font-bold text-base sm:text-lg tracking-wide">
                            MasteryMind
                        </span>
                    </div>

                    {/* NavTabs integradas ao lado da logo apenas no Desktop */}
                    <div className="hidden sm:block">
                        <NavTabs desktopMode={true} />
                    </div>
                </div>

                {/* Bloco Direito: Ações do Utilizador */}
                <div className="flex items-center gap-2">

                    <div className="flex items-center p-1.5 justify-center 
                    w-8 h-8 rounded-full 
                    bg-gray-300 border border-white overflow-hidden
                    hover:cursor-pointer
                    "
                        onClick={() => handleOpenProfile()}>

                        <img
                            src={profileDefaultImage}
                            alt="Perfil"
                            className="w-full h-full object-contain cursor-pointer"
                        />

                    </div>
                </div>
            </header>

            {/* NavTabs exibidas abaixo do cabeçalho apenas no Mobile */}
            <div className="block sm:hidden">
                <NavTabs />
            </div>

            {/* Conteúdo Principal*/}
            <Container as="main" size="sm" className="flex-1 p-4 pb-20">
                <Outlet />
            </Container>

            {/* <Menu isOpen={isMenuModalOpen} onClose={handleClose()} /> */}
            <Menu isOpen={isMenuModalOpen} onClose={() => setIsMenuModalOpen(false)} />
            <Profile isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} onHandleLogout={handleLogout} />

        </div>


    );
}