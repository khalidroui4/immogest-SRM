import React, { useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Button from '@/Components/UI/Button';
import Input from '@/Components/UI/Input';
import Select from '@/Components/UI/Select';
import Modal from '@/Components/UI/Modal';
import DataTable from '@/Components/UI/DataTable';
import { confirmDelete } from '@/utils/confirmDelete';

export default function Modeles({ modeles = [], marques = [], families = [] }) {
    const { flash } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const form = useForm({
        nom_modele: '',
        marque_id: '',
        family_id: '',
        caracteristiques: '',
    });

    const openCreate = () => {
        setEditing(null);
        form.reset();
        setModalOpen(true);
    };

    const openEdit = (m) => {
        setEditing(m);
        form.setData({
            nom_modele: m.nom_modele || '',
            marque_id: m.marque_id || '',
            family_id: m.family_id || '',
            caracteristiques: m.caracteristiques || '',
        });
        setModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editing) {
            form.put(`/admin/modeles/${editing.id}`, { onSuccess: () => setModalOpen(false) });
        } else {
            form.post('/admin/modeles', { onSuccess: () => { form.reset(); setModalOpen(false); } });
        }
    };

    return (
        <AdminLayout>
            <Head title="Gestion des modèles" />

            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-[#11508F]">Gestion des modèles</h1>
                    <p className="text-sm text-slate-500">Modèles rattachés à une marque et une famille</p>
                </div>
                <Button onClick={openCreate} variant="primary">
                    <Plus className="h-4 w-4" />
                    Ajouter un modèle
                </Button>
            </div>

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'nom_modele', label: 'Nom du modèle', cellClassName: 'font-semibold text-slate-800' },
                        { key: 'marque', label: 'Marque', render: (r) => r.marque?.nom_marque || '—' },
                        { key: 'caracteristiques', label: 'Caractéristiques', render: (r) => r.caracteristiques || '—', cellClassName: 'text-slate-500 max-w-xs truncate' },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <div className="flex items-center gap-2">
                                    <button type="button" onClick={() => openEdit(row)} className="p-1.5 text-slate-500 hover:text-[#11508F] cursor-pointer" title="Modifier">
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button type="button" onClick={() => confirmDelete(`/admin/modeles/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer" title="Supprimer">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ),
                        },
                    ]}
                    data={modeles}
                    emptyMessage="Aucun modèle enregistré."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Modifier le modèle' : 'Ajouter un modèle'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Nom du modèle"
                        value={form.data.nom_modele}
                        onChange={(e) => form.setData('nom_modele', e.target.value)}
                        error={form.errors.nom_modele}
                        required
                    />
                    <Select
                        label="Marque"
                        value={form.data.marque_id}
                        onChange={(e) => form.setData('marque_id', e.target.value)}
                        error={form.errors.marque_id}
                        required
                    >
                        <option value="">Sélectionner une marque</option>
                        {marques.map((m) => <option key={m.id} value={m.id}>{m.nom_marque}</option>)}
                    </Select>
                    <Input
                        label="Caractéristiques"
                        value={form.data.caracteristiques}
                        onChange={(e) => form.setData('caracteristiques', e.target.value)}
                        error={form.errors.caracteristiques}
                    />
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
