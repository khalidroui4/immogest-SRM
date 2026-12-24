import React, { useEffect, useMemo, useState } from 'react';

export default function DataTable({ columns, data, emptyMessage = 'Aucune donnée disponible.', onRowClick, pageSize = 20 }) {
    const [page, setPage] = useState(1);

    const totalPages = Math.max(1, Math.ceil(data.length / pageSize));

    useEffect(() => {
        if (page > totalPages) setPage(1);
    }, [data.length, page, totalPages]);

    const paginatedData = useMemo(() => {
        if (data.length <= pageSize) return data;
        const start = (page - 1) * pageSize;
        return data.slice(start, start + pageSize);
    }, [data, page, pageSize]);
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70">
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                className={`py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap ${
                                    col.className || ''
                                }`}
                            >
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                    {data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="py-8 text-center text-slate-400">
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            paginatedData.map((row, idx) => (
                            <tr
                                key={row.id || idx}
                                onClick={onRowClick ? () => onRowClick(row) : undefined}
                                className={`hover:bg-slate-50/80 transition-colors ${
                                    onRowClick ? 'cursor-pointer' : ''
                                }`}
                            >
                                {columns.map((col) => (
                                    <td
                                        key={col.key}
                                        className={`py-3.5 px-4 text-slate-700 whitespace-nowrap ${
                                            col.cellClassName || ''
                                        }`}
                                    >
                                        {col.render ? col.render(row) : row[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
            {data.length > pageSize && (
                <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
                    <span>
                        Affichage {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, data.length)} sur {data.length}
                    </span>
                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                        >
                            Précédent
                        </button>
                        <span className="px-2 font-medium">
                            Page {page} / {totalPages}
                        </span>
                        <button
                            type="button"
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                            className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                        >
                            Suivant
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
