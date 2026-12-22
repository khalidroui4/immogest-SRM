import React from 'react';
import { Search } from 'lucide-react';

export default function SearchInput({
    value,
    onChange,
    placeholder = 'Rechercher...',
    className = '',
}) {
    return (
        <div className={`relative ${className}`}>
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
                type="search"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3.5 py-2 text-sm text-slate-700 placeholder:text-slate-400 transition-colors focus:bg-white focus:border-[#11508F] focus:outline-none focus:ring-2 focus:ring-[#11508F]/15"
            />
        </div>
    );
}
