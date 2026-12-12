export default function Section({ title, count, children, className = '' }) {
    return (
        <section className={`flex flex-col gap-3 py-4 ${className}`}>
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-brandTextLight">{title}</h2>
                {typeof count === 'number' && (
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-brandNavBg text-brandTextLight/80">
                        {count}
                    </span>
                )}
            </div>
            {children}
        </section>
    );
}