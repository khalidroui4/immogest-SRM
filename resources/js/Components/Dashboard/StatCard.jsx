import React from 'react';

const COLOR_THEMES = {
    blue: {
        iconBg: 'bg-[#11508F]/10 text-[#11508F]',
        accent: 'border-l-[#11508F]',
        indicator: 'text-[#11508F]',
    },
    green: {
        iconBg: 'bg-[#57B24A]/10 text-[#3d8a32]',
        accent: 'border-l-[#57B24A]',
        indicator: 'text-[#3d8a32]',
    },
    yellow: {
        iconBg: 'bg-[#FAB61E]/15 text-[#9a6b00]',
        accent: 'border-l-[#FAB61E]',
        indicator: 'text-[#9a6b00]',
    },
};

export default function StatCard({
    title,
    value,
    indicator,
    icon: Icon,
    color = 'blue',
}) {
    const theme = COLOR_THEMES[color] || COLOR_THEMES.blue;

    return (
        <div
            className={`bg-white rounded-lg border border-slate-200/80 border-l-4 ${theme.accent} shadow-xs p-5 flex items-start justify-between gap-4`}
        >
            <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500 truncate">
                    {title}
                </p>
                <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
                    {value}
                </p>
                {indicator && (
                    <p className={`mt-1.5 text-xs font-medium ${theme.indicator}`}>
                        {indicator}
                    </p>
                )}
            </div>
            {Icon && (
                <div className={`p-2.5 rounded-lg shrink-0 ${theme.iconBg}`}>
                    <Icon className="h-5 w-5" />
                </div>
            )}
        </div>
    );
}
