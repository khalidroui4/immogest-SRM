import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function Input({
    id,
    label,
    type = 'text',
    icon: Icon,
    error,
    helperText,
    showPasswordToggle = false,
    required = true,
    className = '',
    ...props
}) {
    const [showSecret, setShowSecret] = useState(false);
    const inputType = showPasswordToggle ? (showSecret ? 'text' : 'password') : type;

    return (
        <div className="space-y-1.5">
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-slate-700">
                    {label}
                </label>
            )}
            <div className="relative">
                {Icon && (
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <Icon className="h-4 w-4" />
                    </div>
                )}
                <input
                    id={id}
                    type={inputType}
                    required={required}
                    className={`block w-full rounded-lg border bg-white py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200 disabled:cursor-not-allowed ${
                        Icon ? 'pl-10' : 'pl-3.5'
                    } ${showPasswordToggle ? 'pr-10' : 'pr-3.5'} ${
                        error
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#11508F] focus:ring-[#11508F]/20'
                    } ${className}`}
                    {...props}
                />
                {showPasswordToggle && (
                    <button
                        type="button"
                        onClick={() => setShowSecret((prev) => !prev)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 focus:outline-none"
                        aria-label={showSecret ? 'Masquer' : 'Afficher'}
                    >
                        {showSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                )}
            </div>
            {error && <p className="text-xs font-medium text-red-600">{error}</p>}
            {helperText && !error && <p className="text-xs text-slate-500">{helperText}</p>}
        </div>
    );
}
