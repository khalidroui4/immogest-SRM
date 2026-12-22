import React, { useState, useMemo } from 'react';
import { confirmDelete } from '@/utils/confirmDelete';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Button from '@/Components/UI/Button';
import Input from '@/Components/UI/Input';
import Select from '@/Components/UI/Select';
import Modal from '@/Components/UI/Modal';
import DataTable from '@/Components/UI/DataTable';
import SearchInput from '@/Components/UI/SearchInput';

export default function Familles({ families, marques, modeles, materiels }) {
    const { flash } = usePage().props;
    const [familyFilter, setFamilyFilter] = useState('');
    const [marqueFilter, setMarqueFilter] = useState('');
    const [search, setSearch] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const form = useForm({
        designation: '',
        family_id: '',
        marque: '',
        modele: '',
        quantite: 0,
        caracteristiques: '',
    });

    const filteredMateriels = useMemo(() => {
        return materiels.filter((m) => {
            if (familyFilter && String(m.family_id) !== familyFilter) return false;
            if (marqueFilter && String(m.marque_id) !== marqueFilter) return false;
            if (search && !m.designation.toLowerCase().includes(search.toLowerCase())) return false;
            return true;
        });
    }, [materiels, familyFilter, marqueFilter, search]);

    const openCreate = () => {
        setEditing(null);
        form.reset();
        form.setData('quantite', 1);
        setModalOpen(true);
    };

    const openEdit = (m) => {
        setEditing(m);
        form.setData({
            designation: m.designation,
            family_id: m.family_id || '',
            marque: m.marque?.nom_marque || '',
            modele: m.modele?.nom_modele || '',
            quantite: m.quantite ?? 0,
            caracteristiques: m.caracteristiques || '',
        });
        setModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editing) {
            form.put(`/admin/materiels/${editing.id}`, { onSuccess: () => setModalOpen(false) });
        } else {
            form.post('/admin/materiels', { onSuccess: () => { form.reset(); setModalOpen(false); } });
        }
    };

    return (
        <AdminLayout>
            <Head title="Gestion des familles" />

            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-[#11508F]">Gestion des familles et matériels</h1>
                    <p className="text-sm text-slate-500">Matériel informatique et Matériel mobilier</p>
                </div>
                <Button onClick={openCreate} variant="primary">
                    <Plus className="h-4 w-4" />
                    Ajouter un matériel
                </Button>
            </div>

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
                <Select value={familyFilter} onChange={(e) => setFamilyFilter(e.target.value)} className="w-full sm:w-52">
                    <option value="">Toutes les familles</option>
                    {families.map((f) => <option key={f.id} value={f.id}>{f.nom_famille}</option>)}
                </Select>
                <Select value={marqueFilter} onChange={(e) => setMarqueFilter(e.target.value)} className="w-full sm:w-48">
                    <option value="">Toutes les marques</option>
                    {marques.map((m) => <option key={m.id} value={m.id}>{m.nom_marque}</option>)}
                </Select>
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'designation', label: 'Désignation', cellClassName: 'font-semibold text-slate-800' },
                        { key: 'marque', label: 'Marque', render: (r) => r.marque?.nom_marque || '—' },
                        { key: 'modele', label: 'Modèle', render: (r) => r.modele?.nom_modele || '—' },
                        { key: 'quantite', label: 'Quantité', cellClassName: 'font-semibold text-[#11508F] tabular-nums' },
                        { key: 'family', label: 'Famille', render: (r) => r.family?.nom_famille || '—' },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <div className="flex items-center gap-2">
                                    <button type="button" onClick={() => openEdit(row)} className="p-1.5 text-slate-500 hover:text-[#11508F] cursor-pointer">
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button type="button" onClick={() => confirmDelete(`/admin/materiels/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ),
                        },
                    ]}
                    data={filteredMateriels}
                    emptyMessage="Aucun matériel trouvé."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Modifier le matériel' : 'Ajouter un matériel'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input label="Désignation" value={form.data.designation} onChange={(e) => form.setData('designation', e.target.value)} error={form.errors.designation} required />
                    <Select label="Famille" value={form.data.family_id} onChange={(e) => form.setData('family_id', e.target.value)} error={form.errors.family_id} required>
                        <option value="">Sélectionner une famille</option>
                        {families.map((f) => <option key={f.id} value={f.id}>{f.nom_famille}</option>)}
                    </Select>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Marque" value={form.data.marque} onChange={(e) => form.setData('marque', e.target.value)} error={form.errors.marque} />
                        <Input label="Modèle" value={form.data.modele} onChange={(e) => form.setData('modele', e.target.value)} error={form.errors.modele} />
                    </div>
                    <Input label="Quantité" type="number" min="0" value={form.data.quantite} onChange={(e) => form.setData('quantite', e.target.value)} error={form.errors.quantite} required />
                    <Input label="Caractéristiques" value={form.data.caracteristiques} onChange={(e) => form.setData('caracteristiques', e.target.value)} />
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
