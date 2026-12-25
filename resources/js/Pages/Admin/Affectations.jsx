import React, { useMemo, useState } from 'react';
import { confirmDelete } from '@/utils/confirmDelete';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Plus, Trash2, Eye, Download, Printer, Lock } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Button from '@/Components/UI/Button';
import Input from '@/Components/UI/Input';
import Select from '@/Components/UI/Select';
import Modal from '@/Components/UI/Modal';
import DataTable from '@/Components/UI/DataTable';
import StatusBadge from '@/Components/UI/StatusBadge';
import FilterPanel from '@/Components/UI/FilterPanel';

export default function Affectations({ affectations, employees, availableAssets }) {
    const { flash } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);
    const [refFilter, setRefFilter] = useState('');
    const [beneficiaireFilter, setBeneficiaireFilter] = useState('');
    const [affectateurFilter, setAffectateurFilter] = useState('');
    const [clotureFilter, setClotureFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');

    const filteredAffectations = useMemo(() => {
        const refQ = refFilter.trim().toLowerCase();
        const benQ = beneficiaireFilter.trim().toLowerCase();
        const affQ = affectateurFilter.trim().toLowerCase();
        return affectations.filter((a) => {
            if (refQ && !(a.reference_affectation || '').toLowerCase().includes(refQ)) return false;
            const beneficiaire = a.employee ? `${a.employee.nom} ${a.employee.prenom}`.toLowerCase() : '';
            if (benQ && !beneficiaire.includes(benQ)) return false;
            if (affQ && !(a.affectateur || '').toLowerCase().includes(affQ)) return false;
            if (clotureFilter === 'cloture' && !a.cloture) return false;
            if (clotureFilter === 'actif' && a.cloture) return false;
            if (dateFilter && a.date_affectation?.slice(0, 10) !== dateFilter) return false;
            return true;
        });
    }, [affectations, refFilter, beneficiaireFilter, affectateurFilter, clotureFilter, dateFilter]);

    const activeFilterCount = [refFilter, beneficiaireFilter, affectateurFilter, clotureFilter, dateFilter].filter(Boolean).length;
    const resetFilters = () => {
        setRefFilter('');
        setBeneficiaireFilter('');
        setAffectateurFilter('');
        setClotureFilter('');
        setDateFilter('');
    };

    const form = useForm({
        reference_affectation: `AFF-${new Date().getFullYear()}-${String(affectations.length + 1).padStart(4, '0')}`,
        employee_id: '',
        date_affectation: new Date().toISOString().slice(0, 10),
        immobilisation_ids: [],
        affectateur: '',
        responsable_hierarchique: '',
        responsable_repartition: '',
    });

    const selectedEmployee = useMemo(
        () => employees.find((emp) => String(emp.id) === String(form.data.employee_id)) || null,
        [employees, form.data.employee_id]
    );

    const siteAvailableAssets = useMemo(() => {
        if (!selectedEmployee) return [];
        if (!selectedEmployee.site_id) return availableAssets;
        return availableAssets.filter((asset) => String(asset.site_id) === String(selectedEmployee.site_id));
    }, [availableAssets, selectedEmployee]);

    const toggleAsset = (id) => {
        const current = form.data.immobilisation_ids;
        if (current.includes(id)) {
            form.setData('immobilisation_ids', current.filter((item) => item !== id));
        } else {
            form.setData('immobilisation_ids', [...current, id]);
        }
    };

    const handlePrintPdf = (id) => {
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = `/admin/affectations/${id}/pdf/preview`;
        iframe.onload = () => {
            iframe.contentWindow?.focus();
            iframe.contentWindow?.print();
        };
        document.body.appendChild(iframe);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        form.post('/admin/affectations', {
            onSuccess: () => {
                form.reset();
                setModalOpen(false);
            },
        });
    };

    return (
        <AdminLayout title="Gestion des affectations" breadcrumb="SRM Patrimoine / Affectations">
            <Head title="Gestion des affectations" />

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            <div className="flex justify-end mb-4">
                <Button onClick={() => setModalOpen(true)} variant="primary">
                    <Plus className="h-4 w-4" />
                    Nouvelle affectation
                </Button>
            </div>

            <FilterPanel activeCount={activeFilterCount} onReset={resetFilters}>
                <Input label="Référence" placeholder="Ex : AFF-2026..." value={refFilter} onChange={(e) => setRefFilter(e.target.value)} required={false} />
                <Input label="Bénéficiaire" placeholder="Nom ou prénom..." value={beneficiaireFilter} onChange={(e) => setBeneficiaireFilter(e.target.value)} required={false} />
                <Input label="Affectateur" placeholder="Nom de l'affectateur..." value={affectateurFilter} onChange={(e) => setAffectateurFilter(e.target.value)} required={false} />
                <Select label="Status" value={clotureFilter} onChange={(e) => setClotureFilter(e.target.value)} required={false}>
                    <option value="">Tous</option>
                    <option value="actif">Affecté</option>
                    <option value="cloture">Clôturé</option>
                </Select>
                <Input label="Date d'affectation" type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} required={false} />
            </FilterPanel>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'reference_affectation', label: 'Référence', cellClassName: 'font-mono text-xs font-semibold text-[#11508F]' },
                        { key: 'employee', label: 'Bénéficiaire', render: (r) => <span className="font-medium text-slate-800">{r.employee ? `${r.employee.nom} ${r.employee.prenom}` : '—'}</span> },
                        { key: 'employee_matricule', label: 'Matricule', render: (r) => <span className="font-mono text-xs text-[#11508F]">{r.employee?.matricule || '—'}</span> },
                        { key: 'employee_fonction', label: 'Fonction', render: (r) => r.employee?.fonction?.nom_fonction || '—' },
                        { key: 'employee_direction', label: 'Direction', render: (r) => r.employee?.direction?.nom_direction || '—' },
                        { key: 'employee_departement', label: 'Département', render: (r) => r.employee?.departement?.nom_departement || '—' },
                        { key: 'employee_division', label: 'Division', render: (r) => r.employee?.division?.nom_division || '—' },
                        { key: 'employee_service', label: 'Service', render: (r) => r.employee?.service?.nom_service || '—' },
                        { key: 'employee_province', label: 'Province', render: (r) => r.employee?.province?.nom_province || '—' },
                        { key: 'employee_site', label: 'Site', render: (r) => r.employee?.site?.nom_site || '—' },
                        {
                            key: 'details',
                            label: 'Matériel(s)',
                            render: (r) =>
                                r.details?.map((d) => `${d.immobilisation?.numero_inventaire} (${d.immobilisation?.materiel?.designation})`).join(', ') || '—',
                        },
                        { key: 'affectateur', label: 'Affectateur', render: (r) => r.affectateur || '—' },
                        { key: 'responsable_hierarchique', label: 'Responsable hiérarchique', render: (r) => r.responsable_hierarchique || '—' },
                        { key: 'responsable_repartition', label: 'Responsable répartition', render: (r) => r.responsable_repartition || '—' },
                        { key: 'date_affectation', label: "Date d'affectation", render: (r) => r.date_affectation?.slice(0, 10) || '—' },
                        {
                            key: 'cloture',
                            label: 'Status',
                            render: (r) => (
                                <StatusBadge
                                    status={r.cloture ? 'reforme' : 'affecte'}
                                    label={r.cloture ? 'Clôturé' : 'Affecté'}
                                />
                            ),
                        },
                        { key: 'date_cloture', label: 'Date de clôture', render: (r) => r.date_cloture?.slice(0, 10) || '—' },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <div className="flex items-center gap-1.5">
                                    <a
                                        href={`/admin/affectations/${row.id}/pdf/preview`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-1.5 text-slate-500 hover:text-[#11508F]"
                                        title="Prévisualiser PDF"
                                    >
                                        <Eye className="h-4 w-4" />
                                    </a>
                                    <a
                                        href={`/admin/affectations/${row.id}/pdf/download`}
                                        className="p-1.5 text-slate-500 hover:text-[#57B24A]"
                                        title="Télécharger PDF"
                                    >
                                        <Download className="h-4 w-4" />
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => handlePrintPdf(row.id)}
                                        className="p-1.5 text-slate-500 hover:text-[#11508F] cursor-pointer"
                                        title="Imprimer"
                                    >
                                        <Printer className="h-4 w-4" />
                                    </button>
                                    {!row.cloture && (
                                        <button
                                            type="button"
                                            onClick={() => router.post(`/admin/affectations/${row.id}/cloture`)}
                                            className="p-1.5 text-slate-500 hover:text-amber-600 cursor-pointer"
                                            title="Clôturer l'affectation"
                                        >
                                            <Lock className="h-4 w-4" />
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => confirmDelete(`/admin/affectations/${row.id}`)}
                                        className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
                                        title="Annuler l'affectation"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ),
                        },
                    ]}
                    data={filteredAffectations}
                    emptyMessage="Aucune affectation enregistrée."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nouvelle affectation">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Référence" value={form.data.reference_affectation} onChange={(e) => form.setData('reference_affectation', e.target.value)} error={form.errors.reference_affectation} required />
                        <Input label="Date d'affectation" type="date" value={form.data.date_affectation} onChange={(e) => form.setData('date_affectation', e.target.value)} required />
                    </div>
                    <Select
                        label="Employé bénéficiaire"
                        value={form.data.employee_id}
                        onChange={(e) => form.setData((prev) => ({ ...prev, employee_id: e.target.value, immobilisation_ids: [] }))}
                        error={form.errors.employee_id}
                        required
                    >
                        <option value="">Sélectionner un employé</option>
                        {employees.map((emp) => (
                            <option key={emp.id} value={emp.id}>{emp.matricule} — {emp.nom} {emp.prenom}</option>
                        ))}
                    </Select>

                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">
                            Immobilisations disponibles en stock ({siteAvailableAssets.length})
                        </label>
                        {form.errors.immobilisation_ids && (
                            <p className="text-xs font-medium text-red-600">{form.errors.immobilisation_ids}</p>
                        )}
                        <div className={`max-h-40 overflow-y-auto border rounded-lg divide-y divide-slate-100 ${!selectedEmployee ? 'bg-slate-100 border-slate-200' : 'bg-white border-slate-200'}`}>
                            {!selectedEmployee ? (
                                <p className="p-3 text-xs text-slate-400">Choisissez d&apos;abord un employé.</p>
                            ) : siteAvailableAssets.length === 0 ? (
                                <p className="p-3 text-xs text-slate-400">Aucune immobilisation en stock dans ce site.</p>
                            ) : (
                                siteAvailableAssets.map((asset) => (
                                    <label key={asset.id} className="flex items-center gap-3 p-2.5 hover:bg-slate-50 cursor-pointer text-sm">
                                        <input
                                            type="checkbox"
                                            checked={form.data.immobilisation_ids.includes(asset.id)}
                                            onChange={() => toggleAsset(asset.id)}
                                            className="rounded border-slate-300 text-[#11508F]"
                                        />
                                        <span className="font-mono text-xs font-semibold text-[#11508F]">{asset.numero_inventaire}</span>
                                        <span className="text-slate-700">{asset.materiel?.designation}</span>
                                    </label>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <Input label="Affectateur" value={form.data.affectateur} onChange={(e) => form.setData('affectateur', e.target.value)} />
                        <Input label="Resp. hiérarchique" value={form.data.responsable_hierarchique} onChange={(e) => form.setData('responsable_hierarchique', e.target.value)} />
                        <Input label="Resp. répartition" value={form.data.responsable_repartition} onChange={(e) => form.setData('responsable_repartition', e.target.value)} />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Créer l'affectation</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
