import React from 'react';

const STATUS_STYLES = {
    // Green - Success / Active / Assigned
    affecte: 'bg-[#57B24A]/10 text-[#3d8a32] border-[#57B24A]/25',
    actif: 'bg-[#57B24A]/10 text-[#3d8a32] border-[#57B24A]/25',
    valide: 'bg-[#57B24A]/10 text-[#3d8a32] border-[#57B24A]/25',
    termine: 'bg-[#57B24A]/10 text-[#3d8a32] border-[#57B24A]/25',
    restitue: 'bg-[#57B24A]/10 text-[#3d8a32] border-[#57B24A]/25',

    // Blue - Info / In Stock / Transferred
    en_stock: 'bg-[#11508F]/10 text-[#11508F] border-[#11508F]/25',
    transfere: 'bg-[#11508F]/10 text-[#11508F] border-[#11508F]/25',
    en_cours: 'bg-[#11508F]/10 text-[#11508F] border-[#11508F]/25',

    // Yellow - Warning / Maintenance / Pending
    maintenance: 'bg-[#FAB61E]/15 text-[#9a6b00] border-[#FAB61E]/35',
    en_attente: 'bg-[#FAB61E]/15 text-[#9a6b00] border-[#FAB61E]/35',
    modifie: 'bg-[#FAB61E]/15 text-[#9a6b00] border-[#FAB61E]/35',

    // Neutral / Retired
    reforme: 'bg-slate-100 text-slate-600 border-slate-200',
    inactif: 'bg-slate-100 text-slate-600 border-slate-200',
};

export default function StatusBadge({ status, label, className = '' }) {
    const normalized = (status || '').toLowerCase().replace(/\s+/g, '_');
    const style = STATUS_STYLES[normalized] || 'bg-slate-100 text-slate-700 border-slate-200';

    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border ${style} ${className}`}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
            {label || status}
        </span>
    );
}
