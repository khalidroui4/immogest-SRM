import React, { useMemo, useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { ArrowLeft, ChevronRight, MapPin } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import DataTable from '@/Components/UI/DataTable';

export default function Emplacements({ provinces = [], sites = [] }) {
    const { flash } = usePage().props;
    const [selectedProvince, setSelectedProvince] = useState(null);

    const provinceRows = useMemo(() => {
        return provinces.map((province) => {
            const provinceSites = sites.filter((s) => s.province_id === province.id);
            const immobilisationsCount = provinceSites.reduce(
                (sum, s) => sum + (s.immobilisations_count || 0),
                0
            );
            return {
                ...province,
                sites_count: provinceSites.length,
                immobilisations_count: immobilisationsCount,
            };
        });
    }, [provinces, sites]);

    const selectedProvinceSites = useMemo(() => {
        if (!selectedProvince) return [];
        return sites.filter((s) => s.province_id === selectedProvince.id);
    }, [selectedProvince, sites]);

    return (
        <AdminLayout>
            <Head title="Gestion des emplacements" />

            {flash?.success && <div className="mb-4 rounded-lg border border-[#57B24A]/30 bg-[#57B24A]/10 px-4 py-3 text-sm text-[#3d8a32]">{flash.success}</div>}
            {flash?.error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{flash.error}</div>}

            <div className="mb-6 flex items-center justify-between">
                <div>
                    {selectedProvince ? (
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setSelectedProvince(null)}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Retour aux provinces
                            </button>
                            <div>
                                <h1 className="text-xl font-bold text-[#11508F]">
                                    {selectedProvince.nom_province}
                                </h1>
                                <p className="text-sm text-slate-500">
                                    {selectedProvinceSites.length} site(s) dans cette province
                                </p>
                            </div>
                        </div>
                    ) : (
                        <>
                            <h1 className="text-xl font-bold text-[#11508F]">Gestion des emplacements</h1>
                            <p className="text-sm text-slate-500">
                                Cliquez sur une province pour voir ses sites et immobilisations
                            </p>
                        </>
                    )}
                </div>
            </div>

            <Card bodyClassName="p-0">
                {selectedProvince ? (
                    <DataTable
                        columns={[
                            { key: 'nom_site', label: 'Nom du site', cellClassName: 'font-semibold text-[#11508F]' },
                            { key: 'code_site', label: 'Code', cellClassName: 'font-mono text-xs' },
                            { key: 'adresse', label: 'Adresse', cellClassName: 'text-slate-600' },
                            {
                                key: 'immobilisations_count',
                                label: 'Immobilisations',
                                render: (r) => (
                                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                                        {r.immobilisations_count ?? 0}
                                    </span>
                                ),
                            },
                        ]}
                        data={selectedProvinceSites}
                        emptyMessage="Aucun site enregistré dans cette province."
                    />
                ) : (
                    <DataTable
                        onRowClick={(row) => setSelectedProvince(row)}
                        columns={[
                            {
                                key: 'nom_province',
                                label: 'Province',
                                render: (r) => (
                                    <div className="flex items-center gap-2 font-semibold text-[#11508F]">
                                        <MapPin className="h-4 w-4 text-slate-400" />
                                        {r.nom_province}
                                    </div>
                                ),
                            },
                            {
                                key: 'sites_count',
                                label: 'Nombre de sites',
                                render: (r) => (
                                    <span className="inline-flex items-center rounded-full bg-[#11508F]/10 px-2.5 py-0.5 text-xs font-semibold text-[#11508F]">
                                        {r.sites_count}
                                    </span>
                                ),
                            },
                            {
                                key: 'immobilisations_count',
                                label: "Nombre d'immobilisations",
                                render: (r) => (
                                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                                        {r.immobilisations_count}
                                    </span>
                                ),
                            },
                            {
                                key: 'chevron',
                                label: '',
                                className: 'w-10',
                                render: () => <ChevronRight className="h-4 w-4 text-slate-400" />,
                            },
                        ]}
                        data={provinceRows}
                        emptyMessage="Aucune province enregistrée."
                    />
                )}
            </Card>
        </AdminLayout>
    );
}
