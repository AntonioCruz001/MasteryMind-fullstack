export default function Surface({ children, className = '' }) {
    return (
        <div
            className={`rounded-xl p-4 bg-brandCardBg border border-white/10 shadow-sm ${className}`}
        >
            {children}
        </div>
    );
}