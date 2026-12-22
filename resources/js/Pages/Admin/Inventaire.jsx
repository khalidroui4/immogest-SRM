import React, { useState } from 'react';
import { confirmDelete } from '@/utils/confirmDelete';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Button from '@/Components/UI/Button';
import Input from '@/Components/UI/Input';
import Select from '@/Components/UI/Select';
import Modal from '@/Components/UI/Modal';
import DataTable from '@/Components/UI/DataTable';
import StatusBadge from '@/Components/UI/StatusBadge';

export default function Inventaire({ inventaires, sites }) {
    const { flash } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);

    const form = useForm({
        reference_inventaire: `INV-${new Date().getFullYear()}-${String(inventaires.length + 1).padStart(3, '0')}`,
        titre: '',
        date_debut: new Date().toISOString().slice(0, 10),
        site_id: '',
        statut: 'en_cours',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        form.post('/admin/inventaire', {
            onSuccess: () => { form.reset(); setModalOpen(false); },
        });
    };

    return (
        <AdminLayout title="Inventaire physique" breadcrumb="SRM Patrimoine / Inventaire">
            <Head title="Inventaire physique" />

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            <div className="flex justify-end mb-5">
                <Button onClick={() => setModalOpen(true)} variant="primary">
                    <Plus className="h-4 w-4" />
                    Nouvelle campagne d&apos;inventaire
                </Button>
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'reference_inventaire', label: 'Référence', cellClassName: 'font-mono text-xs font-semibold text-[#11508F]' },
                        { key: 'titre', label: 'Titre', cellClassName: 'font-medium text-slate-800' },
                        { key: 'site', label: 'Site', render: (r) => r.site?.nom_site || 'Tous les sites' },
                        { key: 'date_debut', label: 'Date début', render: (r) => r.date_debut?.slice(0, 10) },
                        { key: 'statut', label: 'Statut', render: (r) => <StatusBadge status={r.statut} label={r.statut === 'en_cours' ? 'En cours' : 'Terminé'} /> },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <button type="button" onClick={() => confirmDelete(`/admin/inventaire/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            ),
                        },
                    ]}
                    data={inventaires}
                    emptyMessage="Aucune campagne d'inventaire enregistrée."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nouvelle campagne d'inventaire">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input label="Référence" value={form.data.reference_inventaire} onChange={(e) => form.setData('reference_inventaire', e.target.value)} required />
                    <Input label="Titre de la campagne" value={form.data.titre} onChange={(e) => form.setData('titre', e.target.value)} required />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Date début" type="date" value={form.data.date_debut} onChange={(e) => form.setData('date_debut', e.target.value)} required />
                        <Select label="Site" value={form.data.site_id} onChange={(e) => form.setData('site_id', e.target.value)}>
                            <option value="">Tous les sites</option>
                            {sites.map((s) => <option key={s.id} value={s.id}>{s.nom_site}</option>)}
                        </Select>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Créer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
