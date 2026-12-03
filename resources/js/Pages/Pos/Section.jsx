import PosLayout from '@/Layouts/PosLayout';
import { Head } from '@inertiajs/react';

export default function Section({ title, description, stats, columns, rows }) {
    return (
        <PosLayout>
            <Head title={title} />
            <div className="mx-auto max-w-[1500px]">
                <div className="mb-6">
                    <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-700">
                        La Esquina · Administración
                    </p>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        {title}
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">{description}</p>
                </div>
                <div className="mb-6 grid gap-3 sm:grid-cols-3">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/40"
                        >
                            <p className="text-xs font-medium text-slate-500">
                                {stat.label}
                            </p>
                            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                                {stat.value}
                            </p>
                            <p className="mt-1 text-[11px] text-slate-400">
                                {stat.note}
                            </p>
                        </div>
                    ))}
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/40">
                    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                        <div>
                            <h2 className="text-sm font-bold text-slate-800">
                                {title === 'Productos e inventario'
                                    ? 'Inventario de demostración'
                                    : title === 'Clientes'
                                      ? 'Directorio de clientes'
                                      : 'Movimientos recientes'}
                            </h2>
                            <p className="mt-1 text-xs text-slate-500">
                                Información local de muestra · sin conexión a base de datos
                            </p>
                        </div>
                        <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-semibold text-amber-700">
                            Vista de demostración
                        </span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[640px] text-left text-xs">
                            <thead className="bg-slate-50/80 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                <tr>
                                    {columns.map((column) => (
                                        <th
                                            key={column}
                                            scope="col"
                                            className="px-5 py-3.5"
                                        >
                                            {column}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {rows.map((row, rowIndex) => (
                                    <tr
                                        key={`${row[0]}-${rowIndex}`}
                                        className="text-slate-600 transition hover:bg-slate-50/70"
                                    >
                                        {row.map((cell, cellIndex) => (
                                            <td
                                                key={`${cell}-${cellIndex}`}
                                                className={`whitespace-nowrap px-5 py-4 ${
                                                    cellIndex === 0
                                                        ? 'font-semibold text-slate-800'
                                                        : ''
                                                }`}
                                            >
                                                {cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </PosLayout>
    );
}
