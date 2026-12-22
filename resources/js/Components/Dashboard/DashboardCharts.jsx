import React from 'react';
import Card from '@/Components/UI/Card';

export function FamilyDistributionChart({ data }) {
    return (
        <Card
            title="Répartition des immobilisations par famille"
            subtitle="Distribution par catégorie d'actifs"
        >
            <div className="space-y-4">
                {data.map((item) => (
                    <div key={item.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-700">{item.label}</span>
                            <span className="text-slate-500 tabular-nums">
                                <strong className="text-slate-800">{item.count.toLocaleString('fr-FR')}</strong> ({item.percent}%)
                            </span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                            <div
                                className="h-full rounded-full transition-all duration-500"
                                style={{ width: `${item.percent}%`, backgroundColor: item.color }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
}

export function DirectionDistributionChart({ data }) {
    const maxCount = Math.max(...data.map((d) => d.count), 1);

    return (
        <Card
            title="Répartition des immobilisations par direction"
            subtitle="Principales directions et provinces"
        >
            <div className="space-y-3.5">
                {data.map((item) => {
                    const widthPct = Math.round((item.count / maxCount) * 100);
                    return (
                        <div key={item.label} className="space-y-1">
                            <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-medium text-slate-700 truncate">{item.label}</span>
                                <span className="font-semibold text-[#11508F] tabular-nums shrink-0">
                                    {item.count.toLocaleString('fr-FR')}
                                </span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                                <div
                                    className="h-full rounded-full bg-[#11508F] transition-all duration-500"
                                    style={{ width: `${widthPct}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
}

export function AssignmentTrendChart({ data }) {
    const maxCount = Math.max(...data.map((d) => d.count), 1);

    return (
        <Card
            title="Évolution des affectations"
            subtitle="Nombre d'affectations sur les 6 derniers mois"
        >
            <div className="flex items-end justify-between gap-3 h-48 pt-4">
                {data.map((item) => {
                    const heightPct = Math.max(Math.round((item.count / maxCount) * 100), 8);
                    return (
                        <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                            <span className="text-[11px] font-semibold text-slate-700 tabular-nums">
                                {item.count}
                            </span>
                            <div className="w-full max-w-[40px] bg-slate-100 rounded-t-md flex items-end h-32 overflow-hidden">
                                <div
                                    className="w-full bg-[#57B24A] rounded-t-md transition-all duration-500 hover:bg-[#49993d]"
                                    style={{ height: `${heightPct}%` }}
                                />
                            </div>
                            <span className="text-xs font-medium text-slate-500">{item.month}</span>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
}

export function AssetHealthChart({ data }) {
    const total = data.reduce((acc, item) => acc + item.count, 0);

    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    let cumulativePercent = 0;

    return (
        <Card
            title="État général du patrimoine"
            subtitle="Synthèse de la condition physique des actifs"
        >
            <div className="flex flex-col sm:flex-row items-center gap-6 py-2">
                <div className="relative h-36 w-36 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 130 130" className="h-full w-full -rotate-90">
                        <circle
                            cx="65"
                            cy="65"
                            r={radius}
                            fill="transparent"
                            stroke="#F1F5F9"
                            strokeWidth="16"
                        />
                        {data.map((item) => {
                            const dashLength = (item.percent / 100) * circumference;
                            const dashOffset = -((cumulativePercent / 100) * circumference);
                            cumulativePercent += item.percent;
                            return (
                                <circle
                                    key={item.label}
                                    cx="65"
                                    cy="65"
                                    r={radius}
                                    fill="transparent"
                                    stroke={item.color}
                                    strokeWidth="16"
                                    strokeDasharray={`${dashLength} ${circumference}`}
                                    strokeDashoffset={dashOffset}
                                />
                            );
                        })}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-lg font-bold text-slate-800 tabular-nums">
                            {total.toLocaleString('fr-FR')}
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                            Actifs
                        </span>
                    </div>
                </div>

                <div className="flex-1 w-full space-y-3">
                    {data.map((item) => (
                        <div key={item.label} className="flex items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2 min-w-0">
                                <span
                                    className="h-2.5 w-2.5 rounded-full shrink-0"
                                    style={{ backgroundColor: item.color }}
                                />
                                <span className="font-medium text-slate-700 truncate">{item.label}</span>
                            </div>
                            <span className="font-semibold text-slate-800 tabular-nums shrink-0">
                                {item.percent}% ({item.count.toLocaleString('fr-FR')})
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
}
