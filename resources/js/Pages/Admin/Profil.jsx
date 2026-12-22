import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';

export default function Profil({ employee, user }) {
    const rows = [
        { label: 'Nom', value: employee?.nom || user?.nom || user?.name || '—' },
        { label: 'Prénom', value: employee?.prenom || user?.prenom || '—' },
        { label: 'Matricule', value: employee?.matricule || user?.matricule || '—' },
        { label: 'Fonction', value: employee?.fonction?.nom_fonction || '—' },
        { label: 'Direction', value: employee?.direction?.nom_direction || '—' },
        { label: 'Département', value: employee?.departement?.nom_departement || '—' },
        { label: 'Division', value: employee?.division?.nom_division || '—' },
        { label: 'Service', value: employee?.service?.nom_service || '—' },
        { label: 'Province', value: employee?.province?.nom_province || '—' },
        { label: 'Site', value: employee?.site?.nom_site || '—' },
    ];

    return (
        <AdminLayout>
            <Head title="Profil" />

            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold text-[#11508F]">Profil professionnel</h1>
                    <p className="text-sm text-slate-500">Informations organisationnelles</p>
                </div>
                {employee && (
                    <Link
                        href="/admin/personnel"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#11508F] hover:underline"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Retour au personnel
                    </Link>
                )}
            </div>

            <Card className="max-w-2xl" bodyClassName="p-0">
                <table className="w-full text-left border-collapse text-sm">
                    <tbody className="divide-y divide-slate-100">
                        {rows.map((row) => (
                            <tr key={row.label} className="hover:bg-slate-50/70">
                                <th className="py-3.5 px-5 font-semibold text-slate-600 w-48 bg-slate-50/50">
                                    {row.label}
                                </th>
                                <td className="py-3.5 px-5 text-slate-800">{row.value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </AdminLayout>
    );
}
