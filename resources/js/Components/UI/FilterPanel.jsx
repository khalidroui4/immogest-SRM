import React, { useState } from 'react';
import { ChevronDown, Filter, RotateCcw } from 'lucide-react';

export default function FilterPanel({ activeCount = 0, onReset, children }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="mb-5">
            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
                >
                    <Filter className="h-4 w-4 text-[#11508F]" />
                    <span>Filtrer</span>
                    {activeCount > 0 && (
                        <span className="inline-flex items-center justify-center rounded-full bg-[#11508F] px-2 py-0.5 text-xs font-semibold text-white">
                            {activeCount}
                        </span>
                    )}
                    <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>

                {activeCount > 0 && onReset && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Réinitialiser
                    </button>
                )}
            </div>

            {open && (
                <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {children}
                    </div>
                </div>
            )}
        </div>
    );
}
