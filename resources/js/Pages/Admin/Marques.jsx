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

export default function Marques({ marques = [], families = [] }) {
    const { flash } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const form = useForm({
        nom_marque: '',
        family_id: '',
    });

    const openCreate = () => {
        setEditing(null);
        form.reset();
        setModalOpen(true);
    };

    const openEdit = (m) => {
        setEditing(m);
        form.setData({
            nom_marque: m.nom_marque || '',
            family_id: m.family_id || '',
        });
        setModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editing) {
            form.put(`/admin/marques/${editing.id}`, { onSuccess: () => setModalOpen(false) });
        } else {
            form.post('/admin/marques', { onSuccess: () => { form.reset(); setModalOpen(false); } });
        }
    };

    return (
        <AdminLayout>
            <Head title="Gestion des marques" />

            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-[#11508F]">Gestion des marques</h1>
                    <p className="text-sm text-slate-500">Marques disponibles à la SRM Souss-Massa et leur famille associée</p>
                </div>
                <Button onClick={openCreate} variant="primary">
                    <Plus className="h-4 w-4" />
                    Ajouter une marque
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
                        { key: 'nom_marque', label: 'Nom de la marque', cellClassName: 'font-semibold text-slate-800' },
                        { key: 'family', label: 'Famille', render: (r) => r.family?.nom_famille || '—' },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <div className="flex items-center gap-2">
                                    <button type="button" onClick={() => openEdit(row)} className="p-1.5 text-slate-500 hover:text-[#11508F] cursor-pointer" title="Modifier">
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button type="button" onClick={() => confirmDelete(`/admin/marques/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer" title="Supprimer">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ),
                        },
                    ]}
                    data={marques}
                    emptyMessage="Aucune marque enregistrée."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Modifier la marque' : 'Ajouter une marque'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Nom de la marque"
                        value={form.data.nom_marque}
                        onChange={(e) => form.setData('nom_marque', e.target.value)}
                        error={form.errors.nom_marque}
                        required
                    />
                    <Select
                        label="Famille"
                        value={form.data.family_id}
                        onChange={(e) => form.setData('family_id', e.target.value)}
                        error={form.errors.family_id}
                    >
                        <option value="">Aucune famille</option>
                        {families.map((f) => <option key={f.id} value={f.id}>{f.nom_famille}</option>)}
                    </Select>
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
