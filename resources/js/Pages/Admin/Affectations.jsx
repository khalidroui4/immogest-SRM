import React, { useMemo, useState } from 'react';
import { confirmDelete } from '@/utils/confirmDelete';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Plus, Trash2, Eye, Download, Printer } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Button from '@/Components/UI/Button';
import Input from '@/Components/UI/Input';
import Select from '@/Components/UI/Select';
import Modal from '@/Components/UI/Modal';
import DataTable from '@/Components/UI/DataTable';
import StatusBadge from '@/Components/UI/StatusBadge';
import SearchInput from '@/Components/UI/SearchInput';

export default function Affectations({ affectations, employees, availableAssets }) {
    const { flash } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);
    const [search, setSearch] = useState('');

    const filteredAffectations = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return affectations;
        return affectations.filter((a) => {
            const ref = (a.reference_affectation || '').toLowerCase();
            const beneficiaire = a.employee ? `${a.employee.nom} ${a.employee.prenom}`.toLowerCase() : '';
            const affectateur = (a.affectateur || '').toLowerCase();
            return ref.includes(q) || beneficiaire.includes(q) || affectateur.includes(q);
        });
    }, [affectations, search]);

    const form = useForm({
        reference_affectation: `AFF-${new Date().getFullYear()}-${String(affectations.length + 1).padStart(4, '0')}`,
        employee_id: '',
        date_affectation: new Date().toISOString().slice(0, 10),
        immobilisation_ids: [],
        affectateur: '',
        responsable_hierarchique: '',
        responsable_repartition: '',
        observations: '',
    });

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

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <SearchInput
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Rechercher par référence, bénéficiaire ou affectateur..."
                    className="w-full sm:w-96"
                />
                <Button onClick={() => setModalOpen(true)} variant="primary">
                    <Plus className="h-4 w-4" />
                    Nouvelle affectation
                </Button>
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'reference_affectation', label: 'Référence', cellClassName: 'font-mono text-xs font-semibold text-[#11508F]' },
                        { key: 'employee', label: 'Bénéficiaire', render: (r) => <span className="font-medium text-slate-800">{r.employee ? `${r.employee.nom} ${r.employee.prenom}` : '—'}</span> },
                        {
                            key: 'details',
                            label: 'Matériel(s)',
                            render: (r) =>
                                r.details?.map((d) => `${d.immobilisation?.numero_inventaire} (${d.immobilisation?.materiel?.designation})`).join(', ') || '—',
                        },
                        { key: 'affectateur', label: 'Affectateur', render: (r) => r.affectateur || '—' },
                        { key: 'responsable_hierarchique', label: 'Responsable hiérarchique', render: (r) => r.responsable_hierarchique || '—' },
                        { key: 'responsable_repartition', label: 'Responsable répartition', render: (r) => r.responsable_repartition || '—' },
                        { key: 'date_affectation', label: 'Date', render: (r) => r.date_affectation?.slice(0, 10) },
                        { key: 'statut', label: 'Statut', render: (r) => <StatusBadge status={r.statut} label={r.statut === 'en_attente' ? 'En attente' : r.statut} /> },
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
                    <Select label="Employé bénéficiaire" value={form.data.employee_id} onChange={(e) => form.setData('employee_id', e.target.value)} error={form.errors.employee_id} required>
                        <option value="">Sélectionner un employé</option>
                        {employees.map((emp) => (
                            <option key={emp.id} value={emp.id}>{emp.matricule} — {emp.nom} {emp.prenom}</option>
                        ))}
                    </Select>

                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">
                            Immobilisations disponibles en stock ({availableAssets.length})
                        </label>
                        {form.errors.immobilisation_ids && (
                            <p className="text-xs font-medium text-red-600">{form.errors.immobilisation_ids}</p>
                        )}
                        <div className="max-h-40 overflow-y-auto border border-slate-200 rounded-lg divide-y divide-slate-100">
                            {availableAssets.length === 0 ? (
                                <p className="p-3 text-xs text-slate-400">Aucune immobilisation en stock.</p>
                            ) : (
                                availableAssets.map((asset) => (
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

                    <Input label="Observations" value={form.data.observations} onChange={(e) => form.setData('observations', e.target.value)} />

                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Créer l'affectation</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
