import React from 'react';

export default function Select({ id, label, error, children, required = true, className = '', ...props }) {
    return (
        <div className="space-y-1.5">
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-slate-700">
                    {label}
                </label>
            )}
            <select
                id={id}
                required={required}
                className={`block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200 disabled:cursor-not-allowed ${
                    error
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#11508F] focus:ring-[#11508F]/20'
                } ${className}`}
                {...props}
            >
                {children}
            </select>
            {error && <p className="text-xs font-medium text-red-600">{error}</p>}
        </div>
    );
}
