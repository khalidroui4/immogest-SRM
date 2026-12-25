import React, { useState } from 'react';
import { confirmLogout } from '@/utils/confirmDelete';
import { Link, router, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    Tags,
    Package,
    UserCheck,
    MapPin,
    Building2,
    Users,
    User,
    LogOut,
    X,
    ChevronDown,
} from 'lucide-react';

const NAV_ITEMS = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    {
        name: 'Gestion des familles',
        icon: Tags,
        children: [
            { name: 'Matériels', href: '/admin/familles' },
            { name: 'Marques', href: '/admin/marques' },
            { name: 'Modèles', href: '/admin/modeles' },
        ],
    },
    { name: 'Gestion des immobilisations', href: '/admin/immobilisations', icon: Package },
    { name: 'Gestion des affectations', href: '/admin/affectations', icon: UserCheck },
    { name: 'Gestion du personnel', href: '/admin/personnel', icon: Users },
    { name: 'Gestion des emplacements', href: '/admin/emplacements', icon: MapPin },
    { name: 'Organisation', href: '/admin/organisation', icon: Building2 },
    { name: 'Profil', href: '/admin/profil', icon: User },
];

export default function Sidebar({ mobileOpen, setMobileOpen }) {
    const { url } = usePage();

    const isActive = (href) => url === href || (href !== '/admin/dashboard' && url.startsWith(href));
    const isFamilleGroupActive = ['/admin/familles', '/admin/marques', '/admin/modeles'].some((p) => url.startsWith(p));
    const [famillesOpen, setFamillesOpen] = useState(isFamilleGroupActive);

    const handleLogout = () => {
        confirmLogout();
    };

    const content = (
        <div className="flex flex-col h-full bg-white border-r border-slate-200 text-slate-700 select-none">
            {/* Top Logo + Name */}
            <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200 shrink-0">
                <Link href="/admin/dashboard" className="flex items-center gap-3">
                    <img src="/logo.png" alt="SRM" className="h-12 w-auto object-contain" />
                    <span className="text-sm font-bold text-[#11508F] leading-tight">Gestion des immobilisations</span>
                </Link>
                <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="lg:hidden p-1.5 rounded-md text-slate-500 hover:bg-slate-100"
                    aria-label="Fermer"
                >
                    <X className="h-5 w-5" />
                </button>
            </div>

            {/* 7 Navigation Items */}
            <nav className="flex-1 flex flex-col overflow-y-auto py-6 px-3">
                <ul className="flex-1 flex flex-col justify-between">
                    {NAV_ITEMS.map((item) => {
                        const Icon = item.icon;
                        if (item.children) {
                            return (
                                <li key={item.name}>
                                    <button
                                        type="button"
                                        onClick={() => setFamillesOpen((prev) => !prev)}
                                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                                            isFamilleGroupActive
                                                ? 'bg-[#57B24A]/15 text-[#11508F]'
                                                : 'text-slate-700 hover:bg-slate-100 hover:text-[#11508F]'
                                        }`}
                                    >
                                        <span className="flex items-center gap-3 min-w-0">
                                            <Icon className={`h-4 w-4 shrink-0 ${isFamilleGroupActive ? 'text-[#11508F]' : 'text-slate-500'}`} />
                                            <span className="truncate">{item.name}</span>
                                        </span>
                                        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${famillesOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    {famillesOpen && (
                                        <ul className="mt-1 pl-7 space-y-1">
                                            {item.children.map((sub) => {
                                                const subActive = isActive(sub.href);
                                                return (
                                                    <li key={sub.href}>
                                                        <Link
                                                            href={sub.href}
                                                            onClick={() => setMobileOpen(false)}
                                                            className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                                                subActive
                                                                    ? 'bg-[#57B24A] text-white'
                                                                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#11508F]'
                                                            }`}
                                                        >
                                                            {sub.name}
                                                        </Link>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    )}
                                </li>
                            );
                        }
                        const active = isActive(item.href);
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                        active
                                            ? 'bg-[#57B24A] text-white'
                                            : 'text-slate-700 hover:bg-slate-100 hover:text-[#11508F]'
                                    }`}
                                >
                                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-white' : 'text-slate-500'}`} />
                                    <span className="truncate">{item.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Bottom Logout in Red */}
            <div className="p-3 border-t border-slate-200 shrink-0">
                <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                >
                    <LogOut className="h-4 w-4 shrink-0" />
                    <span>Déconnexion</span>
                </button>
            </div>
        </div>
    );

    return (
        <>
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-200 lg:hidden ${
                    mobileOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                {content}
            </aside>

            <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:w-64">
                {content}
            </aside>
        </>
    );
}
