import React from 'react';

export default function Card({ title, subtitle, action, children, className = '', bodyClassName = '' }) {
    return (
        <div className={`bg-white rounded-lg border border-slate-200/80 shadow-xs ${className}`}>
            {(title || action) && (
                <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-100">
                    <div>
                        {title && <h3 className="text-sm font-semibold text-slate-800">{title}</h3>}
                        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
                    </div>
                    {action && <div className="shrink-0">{action}</div>}
                </div>
            )}
            <div className={`p-5 ${bodyClassName}`}>{children}</div>
        </div>
    );
}
