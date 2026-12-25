import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export default function DataTable({ columns, data, emptyMessage = 'Aucune donnée disponible.', onRowClick, pageSize = 20, hideFooter = false }) {
    const [page, setPage] = useState(1);
    const [hasHorizontalOverflow, setHasHorizontalOverflow] = useState(false);
    const tableViewportRef = useRef(null);
    const topScrollbarRef = useRef(null);
    const scrollbarContentRef = useRef(null);

    const totalPages = Math.max(1, Math.ceil(data.length / pageSize));

    useEffect(() => {
        if (page > totalPages) setPage(1);
    }, [data.length, page, totalPages]);

    const paginatedData = useMemo(() => {
        if (data.length <= pageSize) return data;
        const start = (page - 1) * pageSize;
        return data.slice(start, start + pageSize);
    }, [data, page, pageSize]);

    const syncScrollbarWidth = useCallback(() => {
        const viewport = tableViewportRef.current;
        if (!viewport) return;
        setHasHorizontalOverflow(viewport.scrollWidth > viewport.clientWidth + 1);
        if (scrollbarContentRef.current) {
            scrollbarContentRef.current.style.width = `${viewport.scrollWidth}px`;
        }
    }, []);

    useEffect(() => {
        syncScrollbarWidth();
        const viewport = tableViewportRef.current;
        const table = viewport?.querySelector('table');
        if (!viewport || typeof ResizeObserver === 'undefined') return;
        const observer = new ResizeObserver(syncScrollbarWidth);
        observer.observe(viewport);
        if (table) observer.observe(table);
        return () => observer.disconnect();
    }, [columns.length, data.length, syncScrollbarWidth]);

    const syncScrollPosition = (source, target) => {
        if (source && target && target.scrollLeft !== source.scrollLeft) {
            target.scrollLeft = source.scrollLeft;
        }
    };

    return (
        <div>
            {hasHorizontalOverflow && <div
                ref={topScrollbarRef}
                onScroll={() => syncScrollPosition(topScrollbarRef.current, tableViewportRef.current)}
                className="table-top-scrollbar overflow-x-auto overflow-y-hidden border-b border-slate-200 bg-slate-50/50"
                aria-label="Défilement horizontal du tableau"
                role="scrollbar"
                aria-orientation="horizontal"
            >
                <div ref={scrollbarContentRef} className="h-3" />
            </div>}
            <div
                ref={tableViewportRef}
                onScroll={() => syncScrollPosition(tableViewportRef.current, topScrollbarRef.current)}
                className="table-content-scrollbar-hidden overflow-x-auto"
            >
            <table className="w-full border-collapse text-left">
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
            </div>
            {!hideFooter && data.length > 0 && (
                <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
                    <span>
                        Affichage {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, data.length)} sur {data.length}
                    </span>
                    <div className="flex items-center gap-1.5">
                        {totalPages > 1 && <button
                            type="button"
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                        >
                            Précédent
                        </button>}
                        <span className="px-2 font-medium">Page {page} / {totalPages}</span>
                        {totalPages > 1 && <button
                            type="button"
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                            className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-default"
                        >
                            Suivant
                        </button>}
                    </div>
                </div>
            )}
        </div>
    );
}
