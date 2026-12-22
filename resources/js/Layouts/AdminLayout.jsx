import React, { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import Sidebar from '@/Components/Layout/Sidebar';
import Header from '@/Components/Layout/Header';
import Modal from '@/Components/UI/Modal';
import Button from '@/Components/UI/Button';

export default function AdminLayout({ children }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [deleteUrl, setDeleteUrl] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [logoutOpen, setLogoutOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    useEffect(() => {
        const handleDeleteEvent = (e) => setDeleteUrl(e.detail?.url || null);
        const handleLogoutEvent = () => setLogoutOpen(true);
        window.addEventListener('app:confirm-delete', handleDeleteEvent);
        window.addEventListener('app:confirm-logout', handleLogoutEvent);
        return () => {
            window.removeEventListener('app:confirm-delete', handleDeleteEvent);
            window.removeEventListener('app:confirm-logout', handleLogoutEvent);
        };
    }, []);

    const handleConfirmLogout = () => {
        setLoggingOut(true);
        router.post('/logout', {}, {
            onFinish: () => {
                setLoggingOut(false);
                setLogoutOpen(false);
            },
        });
    };

    const handleConfirmDelete = () => {
        if (!deleteUrl) return;
        setDeleting(true);
        router.delete(deleteUrl, {
            onFinish: () => {
                setDeleting(false);
                setDeleteUrl(null);
            },
        });
    };

    return (
        <div className="min-h-screen bg-[#F5F7FA] text-slate-800">
            <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

            <div className="flex flex-col min-h-screen lg:pl-64">
                <Header onMenuClick={() => setMobileOpen(true)} />
                <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1500px] w-full mx-auto">
                    {children}
                </main>
            </div>

            <Modal
                open={Boolean(deleteUrl)}
                onClose={() => !deleting && setDeleteUrl(null)}
                title="Confirmer la suppression"
            >
                <p className="text-sm text-slate-600 mb-6">
                    Êtes-vous sûr de vouloir supprimer cet élément ? Cette action est irréversible.
                </p>
                <div className="flex justify-end gap-2">
                    <Button variant="secondary" onClick={() => setDeleteUrl(null)} disabled={deleting}>
                        Annuler
                    </Button>
                    <Button variant="danger" onClick={handleConfirmDelete} loading={deleting}>
                        Supprimer
                    </Button>
                </div>
            </Modal>

            <Modal
                open={logoutOpen}
                onClose={() => !loggingOut && setLogoutOpen(false)}
                title="Confirmer la déconnexion"
            >
                <p className="text-sm text-slate-600 mb-6">
                    Êtes-vous sûr de vouloir vous déconnecter ?
                </p>
                <div className="flex justify-end gap-2">
                    <Button variant="secondary" onClick={() => setLogoutOpen(false)} disabled={loggingOut}>
                        Annuler
                    </Button>
                    <Button variant="danger" onClick={handleConfirmLogout} loading={loggingOut}>
                        Déconnexion
                    </Button>
                </div>
            </Modal>
        </div>
    );
}
