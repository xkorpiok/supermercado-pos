import { Link, usePage } from '@inertiajs/react';

const navigation = [
    { label: 'Caja / POS', href: '/', icon: 'grid' },
    { label: 'Productos e inventario', href: '/productos', icon: 'box' },
    { label: 'Ventas y cierre de caja', href: '/ventas', icon: 'receipt' },
    { label: 'Clientes', href: '/clientes', icon: 'users' },
];

function Icon({ name, className = 'h-5 w-5' }) {
    const paths = {
        grid: (
            <>
                <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
                <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
                <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
                <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
            </>
        ),
        box: (
            <>
                <path d="m4 7 8-4 8 4v10l-8 4-8-4V7Z" />
                <path d="m4 7 8 4 8-4M12 11v10" />
            </>
        ),
        receipt: (
            <>
                <path d="M5 3.5h14v17l-3.5-2-3.5 2-3.5-2-3.5 2v-17Z" />
                <path d="M8.5 8h7M8.5 12h7M8.5 16h3" />
            </>
        ),
        users: (
            <>
                <path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20" />
                <circle cx="9.5" cy="7" r="4" />
                <path d="M17 11a4 4 0 0 0 0-8M21 20v-1.5a4 4 0 0 0-3-3.87" />
            </>
        ),
        search: (
            <>
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
            </>
        ),
        plus: <path d="M12 5v14M5 12h14" />,
        minus: <path d="M5 12h14" />,
        trash: (
            <>
                <path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 14h11l1-14M9 7V4h6v3" />
            </>
        ),
        arrow: <path d="m9 18 6-6-6-6" />,
        ticket: (
            <>
                <path d="M4 5h16v4a3 3 0 0 0 0 6v4H4v-4a3 3 0 0 0 0-6V5Z" />
                <path d="M12 8v1M12 12v1M12 16v.01" />
            </>
        ),
        close: <path d="m6 6 12 12M18 6 6 18" />,
        print: (
            <>
                <path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
                <path d="M7 14h10v7H7zM17 11h.01" />
            </>
        ),
        check: <path d="m5 12 4 4L19 6" />,
    };

    return (
        <svg
            aria-hidden="true"
            className={className}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
        >
            {paths[name]}
        </svg>
    );
}

export { Icon };

export default function PosLayout({ children }) {
    const { url } = usePage();
    const formattedDate = new Intl.DateTimeFormat('es-CO', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    }).format(new Date());

    return (
        <div className="min-h-screen bg-[#f7f8f6] text-slate-900">
            <aside className="border-b border-slate-200 bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex lg:w-[250px] lg:flex-col lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between px-5 py-4 lg:px-6 lg:pb-7 lg:pt-7">
                    <Link href="/" className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-sm shadow-emerald-200">
                            <svg
                                aria-hidden="true"
                                className="h-6 w-6"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                viewBox="0 0 24 24"
                            >
                                <path d="M4 8h16l-1.5 12h-13L4 8Z" />
                                <path d="M8 9V6a4 4 0 0 1 8 0v3M8 13h.01M16 13h.01" />
                            </svg>
                        </span>
                        <span>
                            <span className="block text-sm font-bold tracking-tight text-slate-900">
                                La Esquina
                            </span>
                            <span className="block text-xs text-slate-500">
                                Minimercado
                            </span>
                        </span>
                    </Link>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 lg:hidden">
                        En línea
                    </span>
                </div>

                <div className="hidden px-5 pb-5 lg:block lg:px-6">
                    <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/80 px-3 py-3">
                        <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-white text-emerald-700 shadow-sm">
                            <Icon name="ticket" className="h-[18px] w-[18px]" />
                            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
                        </span>
                        <span className="min-w-0">
                            <span className="block text-xs font-semibold text-slate-800">
                                Caja principal
                            </span>
                            <span className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Caja abierta
                            </span>
                        </span>
                    </div>
                </div>

                <nav
                    aria-label="Navegación principal"
                    className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible lg:px-4"
                >
                    <p className="hidden px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 lg:block">
                        Menú principal
                    </p>
                    {navigation.map((item) => {
                        const active =
                            item.href === '/'
                                ? url === '/' || url.startsWith('/?')
                                : url.startsWith(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={active ? 'page' : undefined}
                                className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition lg:w-full lg:px-3 lg:py-3 ${
                                    active
                                        ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-200'
                                        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                                }`}
                            >
                                <Icon
                                    name={item.icon}
                                    className="h-[18px] w-[18px] shrink-0"
                                />
                                <span>{item.label}</span>
                                {active && (
                                    <Icon
                                        name="arrow"
                                        className="ml-auto hidden h-4 w-4 opacity-70 lg:block"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="hidden border-t border-slate-100 p-4 lg:block">
                    <div className="flex items-center gap-3 rounded-xl px-2 py-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">
                            CR
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-slate-800">
                                Camila Rojas
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-500">
                                Cajera · Turno mañana
                            </p>
                        </div>
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    </div>
                </div>
            </aside>

            <div className="lg:pl-[250px]">
                <header className="flex h-[66px] items-center justify-between border-b border-slate-200/80 bg-white/80 px-5 sm:px-8">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>La Esquina</span>
                        <span className="text-slate-300">/</span>
                        <span className="font-semibold text-slate-800">
                            {navigation.find((item) =>
                                item.href === '/'
                                    ? url === '/'
                                    : url.startsWith(item.href),
                            )?.label || 'Caja / POS'}
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="hidden text-xs text-slate-500 sm:block">
                            {formattedDate.charAt(0).toUpperCase() +
                                formattedDate.slice(1)}
                        </span>
                        <span className="h-5 w-px bg-slate-200" />
                        <div className="flex items-center gap-2">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-[10px] font-bold text-amber-800 lg:hidden">
                                CR
                            </span>
                            <span className="text-xs font-semibold text-slate-700">
                                Camila Rojas
                            </span>
                        </div>
                    </div>
                </header>
                <main className="p-4 sm:p-6 lg:p-7">{children}</main>
            </div>
        </div>
    );
}
