import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import StatCard from '@/Components/Dashboard/StatCard';

export default function Dashboard({ stats = {} }) {
    return (
        <AdminLayout>
            <Head title="Tableau de bord" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-[#11508F]">Tableau de bord</h1>
                <p className="mt-1 text-sm text-slate-600">
                    Vue globale du patrimoine matériel de la SRM Souss-Massa.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                <Link href="/admin/familles" className="block transition-transform hover:-translate-y-0.5">
                    <StatCard
                        title="Nombre de matériel en stock"
                        value={(stats.stockMateriels ?? 0).toLocaleString('fr-FR')}
                        color="blue"
                    />
                </Link>
                <Link href="/admin/immobilisations" className="block transition-transform hover:-translate-y-0.5">
                    <StatCard
                        title="Immobilisations en stock"
                        value={(stats.stockImmobilisations ?? 0).toLocaleString('fr-FR')}
                        color="green"
                    />
                </Link>
                <Link href="/admin/affectations" className="block transition-transform hover:-translate-y-0.5">
                    <StatCard
                        title="Immobilisations affectées"
                        value={(stats.affectedImmobilisations ?? 0).toLocaleString('fr-FR')}
                        color="blue"
                    />
                </Link>
                <Link href="/admin/personnel" className="block transition-transform hover:-translate-y-0.5">
                    <StatCard
                        title="Nombre total des employés"
                        value={(stats.totalEmployees ?? 0).toLocaleString('fr-FR')}
                        color="green"
                    />
                </Link>
                <Link href="/admin/emplacements" className="block transition-transform hover:-translate-y-0.5">
                    <StatCard
                        title="Nombre total des sites"
                        value={(stats.totalSites ?? 0).toLocaleString('fr-FR')}
                        color="yellow"
                    />
                </Link>
            </div>
        </AdminLayout>
    );
}
