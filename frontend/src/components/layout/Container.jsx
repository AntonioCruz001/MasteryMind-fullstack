const sizes = {
    sm: 'max-w-md',      // Formulários de Auth, telas focadas
    md: 'max-w-2xl',     // Configurações, modais/páginas estreitas
    lg: 'max-w-5xl',     // Padrão das páginas internas (Dashboard, Listas)
    full: 'max-w-none',  // Largura total quando necessário
};

export default function Container({
    children,
    size = 'lg',
    as: Component = 'div',
    className = '',
}) {
    const maxWidthClass = sizes[size] || sizes.lg;

    return (
        <Component className={`w-full ${maxWidthClass} mx-auto px-4 sm:px-6 ${className}`}>
            {children}
        </Component>
    );
}