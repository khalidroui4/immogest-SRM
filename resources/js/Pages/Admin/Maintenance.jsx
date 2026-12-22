import React, { useState } from 'react';
import { confirmDelete } from '@/utils/confirmDelete';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Plus, Trash2, CheckCircle } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Button from '@/Components/UI/Button';
import Input from '@/Components/UI/Input';
import Select from '@/Components/UI/Select';
import Modal from '@/Components/UI/Modal';
import DataTable from '@/Components/UI/DataTable';
import StatusBadge from '@/Components/UI/StatusBadge';

export default function Maintenance({ maintenances, immobilisations }) {
    const { flash } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);

    const form = useForm({
        immobilisation_id: '',
        type_maintenance: 'corrective',
        description_panne: '',
        date_demande: new Date().toISOString().slice(0, 10),
        cout: '',
        statut: 'en_attente',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        form.post('/admin/maintenance', {
            onSuccess: () => { form.reset(); setModalOpen(false); },
        });
    };

    return (
        <AdminLayout title="Maintenance" breadcrumb="SRM Patrimoine / Maintenance">
            <Head title="Maintenance" />

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            <div className="flex justify-end mb-5">
                <Button onClick={() => setModalOpen(true)} variant="primary">
                    <Plus className="h-4 w-4" />
                    Nouvelle intervention
                </Button>
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'immobilisation', label: 'Immobilisation', render: (r) => <span className="font-mono text-xs font-semibold text-[#11508F]">{r.immobilisation?.numero_inventaire}</span> },
                        { key: 'type_maintenance', label: 'Type', cellClassName: 'capitalize' },
                        { key: 'description_panne', label: 'Description', cellClassName: 'max-w-xs truncate' },
                        { key: 'date_demande', label: 'Date demande', render: (r) => r.date_demande?.slice(0, 10) },
                        { key: 'statut', label: 'Statut', render: (r) => <StatusBadge status={r.statut} label={r.statut.replace('_', ' ')} /> },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <div className="flex items-center gap-2">
                                    {row.statut !== 'termine' && (
                                        <button
                                            type="button"
                                            onClick={() => router.patch(`/admin/maintenance/${row.id}/status`, { statut: 'termine' })}
                                            className="p-1.5 text-slate-500 hover:text-[#57B24A] cursor-pointer"
                                            title="Clôturer"
                                        >
                                            <CheckCircle className="h-4 w-4" />
                                        </button>
                                    )}
                                    <button type="button" onClick={() => confirmDelete(`/admin/maintenance/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ),
                        },
                    ]}
                    data={maintenances}
                    emptyMessage="Aucune intervention enregistrée."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nouvelle intervention">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Select label="Immobilisation" value={form.data.immobilisation_id} onChange={(e) => form.setData('immobilisation_id', e.target.value)} required>
                        <option value="">Sélectionner une immobilisation</option>
                        {immobilisations.map((a) => <option key={a.id} value={a.id}>{a.numero_inventaire} — {a.materiel?.designation}</option>)}
                    </Select>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select label="Type" value={form.data.type_maintenance} onChange={(e) => form.setData('type_maintenance', e.target.value)}>
                            <option value="corrective">Corrective</option>
                            <option value="preventive">Préventive</option>
                        </Select>
                        <Input label="Date demande" type="date" value={form.data.date_demande} onChange={(e) => form.setData('date_demande', e.target.value)} required />
                    </div>
                    <Input label="Description de la panne / intervention" value={form.data.description_panne} onChange={(e) => form.setData('description_panne', e.target.value)} required />
                    <Input label="Coût estimé (MAD)" type="number" step="0.01" value={form.data.cout} onChange={(e) => form.setData('cout', e.target.value)} />
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
