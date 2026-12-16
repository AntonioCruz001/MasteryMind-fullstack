import { Outlet } from "react-router-dom";
import Container from "../components/layout/Container";

export default function AuthLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-brandBg">
            <header className="bg-brandPrimary h-14 flex items-center justify-center shadow-md">
                <h1 className="text-white font-bold text-lg">Mastery Mind</h1>
            </header>

            <Container as="main" size="sm" className="flex-1 py-4">
                <Outlet />
            </Container>
        </div>
    );
}