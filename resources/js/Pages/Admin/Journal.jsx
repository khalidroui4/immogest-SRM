import React from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import DataTable from '@/Components/UI/DataTable';

export default function Journal({ logs }) {
    return (
        <AdminLayout title="Journal d'activité" breadcrumb="SRM Patrimoine / Journal">
            <Head title="Journal d'activité" />

            <Card title="Historique des opérations" subtitle="100 dernières actions enregistrées dans le système" bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'user', label: 'Utilisateur', render: (r) => r.user?.name || 'Système' },
                        { key: 'action', label: 'Action', cellClassName: 'font-mono text-xs font-semibold text-[#11508F]' },
                        { key: 'model_type', label: 'Entité', render: (r) => r.model_type ? r.model_type.split('\\').pop() : '—' },
                        { key: 'model_id', label: 'ID' },
                        { key: 'created_at', label: 'Date & Heure', render: (r) => r.created_at?.replace('T', ' ').slice(0, 19) },
                    ]}
                    data={logs}
                    emptyMessage="Aucune activité enregistrée pour le moment."
                />
            </Card>
        </AdminLayout>
    );
}
