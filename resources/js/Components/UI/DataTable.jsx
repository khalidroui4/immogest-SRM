import React from 'react';

export default function DataTable({ columns, data, emptyMessage = 'Aucune donnée disponible.', onRowClick }) {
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
                        data.map((row, idx) => (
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
        </div>
    );
}
