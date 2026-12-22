import React, { useState, useRef, useEffect } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { Menu, ChevronDown, User, LogOut } from 'lucide-react';
import { confirmLogout } from '@/utils/confirmDelete';

export default function Header({ onMenuClick }) {
    const { auth } = usePage().props;
    const user = auth?.user || { name: 'Super Admin' };

    const [open, setOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handleClick = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    return (
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onMenuClick}
                    className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                    aria-label="Menu"
                >
                    <Menu className="h-5 w-5" />
                </button>
                <span className="text-sm sm:text-base font-semibold text-[#11508F]">
                    Bienvenue au dashboard Super Admin
                </span>
            </div>

            <div className="relative" ref={ref}>
                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-slate-100 text-sm font-medium text-slate-700 cursor-pointer"
                >
                    <span>{user.name}</span>
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                </button>

                {open && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg border border-slate-200 shadow-md py-1 z-50">
                        <Link
                            href="/admin/profil"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                            <User className="h-4 w-4 text-slate-400" />
                            Profil
                        </Link>
                        <button
                            type="button"
                            onClick={() => {
                                setDropdownOpen(false);
                                confirmLogout();
                            }}
                            className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                            <LogOut className="h-4 w-4" />
                            Déconnexion
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
}
