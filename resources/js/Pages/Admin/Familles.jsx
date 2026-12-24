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
import FilterPanel from '@/Components/UI/FilterPanel';

export default function Familles({ families, marques, modeles, materiels }) {
    const { flash } = usePage().props;
    const [designationFilter, setDesignationFilter] = useState('');
    const [familyFilter, setFamilyFilter] = useState('');
    const [marqueFilter, setMarqueFilter] = useState('');
    const [modeleFilter, setModeleFilter] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const form = useForm({
        designation: '',
        family_id: '',
        marque_id: '',
        modele_id: '',
        quantite: 0,
        caracteristiques: '',
    });

    const filteredMateriels = useMemo(() => {
        const q = designationFilter.trim().toLowerCase();
        return materiels.filter((m) => {
            if (q && !(m.designation || '').toLowerCase().includes(q)) return false;
            if (familyFilter && String(m.family_id) !== familyFilter) return false;
            if (marqueFilter && String(m.marque_id) !== marqueFilter) return false;
            if (modeleFilter && String(m.modele_id) !== modeleFilter) return false;
            return true;
        });
    }, [materiels, designationFilter, familyFilter, marqueFilter, modeleFilter]);

    const activeFilterCount = [designationFilter, familyFilter, marqueFilter, modeleFilter].filter(Boolean).length;
    const resetFilters = () => {
        setDesignationFilter('');
        setFamilyFilter('');
        setMarqueFilter('');
        setModeleFilter('');
    };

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
            marque_id: m.marque_id || '',
            modele_id: m.modele_id || '',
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

    const availableModeles = useMemo(() => {
        if (!form.data.marque_id) return [];
        return modeles.filter((m) => String(m.marque_id) === String(form.data.marque_id));
    }, [modeles, form.data.marque_id]);

    return (
        <AdminLayout>
            <Head title="Gestion des matériels" />

            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-[#11508F]">Gestion des matériels</h1>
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
            <FilterPanel activeCount={activeFilterCount} onReset={resetFilters}>
                <Input
                    label="Désignation"
                    placeholder="Filtrer par désignation..."
                    value={designationFilter}
                    onChange={(e) => setDesignationFilter(e.target.value)}
                    required={false}
                />
                <Select label="Famille" value={familyFilter} onChange={(e) => setFamilyFilter(e.target.value)} required={false}>
                    <option value="">Toutes les familles</option>
                    {families.map((f) => <option key={f.id} value={f.id}>{f.nom_famille}</option>)}
                </Select>
                <Select label="Marque" value={marqueFilter} onChange={(e) => setMarqueFilter(e.target.value)} required={false}>
                    <option value="">Toutes les marques</option>
                    {marques.map((m) => <option key={m.id} value={m.id}>{m.nom_marque}</option>)}
                </Select>
                <Select label="Modèle" value={modeleFilter} onChange={(e) => setModeleFilter(e.target.value)} required={false}>
                    <option value="">Tous les modèles</option>
                    {modeles.map((m) => <option key={m.id} value={m.id}>{m.nom_modele}</option>)}
                </Select>
            </FilterPanel>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'designation', label: 'Désignation', cellClassName: 'font-semibold text-slate-800' },
                        { key: 'marque', label: 'Marque', render: (r) => r.marque?.nom_marque || '—' },
                        { key: 'modele', label: 'Modèle', render: (r) => r.modele?.nom_modele || '—' },
                        { key: 'caracteristiques', label: 'Caractéristiques', render: (r) => r.caracteristiques || '—', cellClassName: 'text-slate-500 max-w-xs truncate' },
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select
                            label="Marque"
                            value={form.data.marque_id}
                            onChange={(e) => {
                                form.setData((prev) => ({ ...prev, marque_id: e.target.value, modele_id: '' }));
                            }}
                            error={form.errors.marque_id}
                        >
                            <option value="">Sélectionner une marque</option>
                            {marques.map((m) => <option key={m.id} value={m.id}>{m.nom_marque}</option>)}
                        </Select>
                        <Select
                            label="Modèle"
                            value={form.data.modele_id}
                            onChange={(e) => form.setData('modele_id', e.target.value)}
                            error={form.errors.modele_id}
                            disabled={!form.data.marque_id}
                        >
                            <option value="">
                                {form.data.marque_id ? 'Sélectionner un modèle' : 'Choisissez d\'abord une marque'}
                            </option>
                            {availableModeles.map((m) => <option key={m.id} value={m.id}>{m.nom_modele}</option>)}
                        </Select>
                    </div>
                    <Input label="Quantité" type="number" min="0" value={form.data.quantite} onChange={(e) => form.setData('quantite', e.target.value)} error={form.errors.quantite} required />
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
