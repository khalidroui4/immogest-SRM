import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import StatusBadge from '@/Components/UI/StatusBadge';

const STATUT_LABELS = {
    en_stock: 'En stock',
    affecte: 'Affecté',
    maintenance: 'En maintenance',
    reforme: 'Réformé',
};

export default function ImmobilisationShow({ immobilisation }) {
    const infoItems = [
        { label: "N° d'inventaire", value: immobilisation.numero_inventaire },
        { label: 'N° de série', value: immobilisation.numero_serie || '—' },
        { label: 'Statut', value: <StatusBadge status={immobilisation.statut} label={STATUT_LABELS[immobilisation.statut] || immobilisation.statut} /> },
        { label: 'Désignation du matériel', value: immobilisation.materiel?.designation || '—' },
        { label: 'Marque', value: immobilisation.materiel?.marque?.nom_marque || '—' },
        { label: 'Modèle', value: immobilisation.materiel?.modele?.nom_modele || '—' },
        { label: 'Famille', value: immobilisation.materiel?.family?.nom_famille || '—' },
        { label: 'Caractéristiques', value: immobilisation.materiel?.caracteristiques || immobilisation.materiel?.modele?.caracteristiques || '—' },
        { label: 'Province', value: immobilisation.site?.province?.nom_province || '—' },
        { label: 'Site', value: immobilisation.site?.nom_site || '—' },
        { label: 'Emplacement', value: immobilisation.emplacement || '—' },
        { label: "Date d'acquisition", value: immobilisation.date_acquisition?.slice(0, 10) || '—' },
        {
            label: "Valeur d'acquisition",
            value: immobilisation.valeur_acquisition ? `${Number(immobilisation.valeur_acquisition).toLocaleString('fr-FR')} DH` : '—',
        },
    ];

    return (
        <AdminLayout>
            <Head title={`Immobilisation — ${immobilisation.numero_inventaire}`} />

            <div className="mb-6 flex items-center gap-3">
                <Link
                    href="/admin/immobilisations"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Retour
                </Link>
                <div>
                    <h1 className="text-xl font-bold text-[#11508F]">
                        {immobilisation.numero_inventaire}
                    </h1>
                    <p className="text-sm text-slate-500">
                        {immobilisation.materiel?.designation || 'Détails de l\'immobilisation'}
                    </p>
                </div>
            </div>

            <Card>
                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {infoItems.map((item) => (
                        <div key={item.label} className="border-b border-slate-100 pb-3">
                            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                {item.label}
                            </dt>
                            <dd className="mt-1 text-sm font-medium text-slate-800">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </Card>
        </AdminLayout>
    );
}
