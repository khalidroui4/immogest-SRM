import React, { useState } from 'react';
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
import StatusBadge from '@/Components/UI/StatusBadge';
import SearchInput from '@/Components/UI/SearchInput';

const STATUT_LABELS = {
    en_stock: 'En stock',
    affecte: 'Affecté',
    maintenance: 'En maintenance',
    reforme: 'Réformé',
};

export default function Immobilisations({ immobilisations, materiels, sites, filters }) {
    const { flash } = usePage().props;
    const [search, setSearch] = useState(filters?.search || '');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const form = useForm({
        materiel_id: '',
        numero_inventaire: '',
        numero_serie: '',
        date_acquisition: '',
        valeur_acquisition: '',
        etat: 'bon',
        statut: 'en_stock',
        site_id: '',
        emplacement: '',
    });

    const handleSearch = (e) => {
        const val = e.target.value;
        setSearch(val);
        router.get('/admin/immobilisations', { search: val }, { preserveState: true, replace: true });
    };

    const openCreate = () => {
        setEditing(null);
        form.reset();
        form.setData({ ...form.data, etat: 'bon', statut: 'en_stock' });
        setModalOpen(true);
    };

    const openEdit = (item) => {
        setEditing(item);
        form.setData({
            materiel_id: item.materiel_id,
            numero_inventaire: item.numero_inventaire,
            numero_serie: item.numero_serie || '',
            date_acquisition: item.date_acquisition ? item.date_acquisition.slice(0, 10) : '',
            valeur_acquisition: item.valeur_acquisition || '',
            etat: item.etat,
            statut: item.statut,
            site_id: item.site_id || '',
            emplacement: item.emplacement || '',
        });
        setModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editing) {
            form.put(`/admin/immobilisations/${editing.id}`, { onSuccess: () => setModalOpen(false) });
        } else {
            form.post('/admin/immobilisations', { onSuccess: () => { form.reset(); setModalOpen(false); } });
        }
    };

    return (
        <AdminLayout title="Gestion des immobilisations" breadcrumb="SRM Patrimoine / Immobilisations">
            <Head title="Gestion des immobilisations" />

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <SearchInput
                    value={search}
                    onChange={handleSearch}
                    placeholder="Rechercher par N° inventaire ou S/N..."
                    className="w-full sm:w-80"
                />
                <Button onClick={openCreate} variant="primary">
                    <Plus className="h-4 w-4" />
                    Nouvelle immobilisation
                </Button>
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'numero_serie', label: 'Numéro de série', render: (r) => r.numero_serie || '—' },
                        { key: 'numero_inventaire', label: 'Numéro d\'inventaire', cellClassName: 'font-mono text-xs font-semibold text-[#11508F]' },
                        { key: 'materiel', label: 'Désignation du matériel', render: (r) => <span className="font-medium text-slate-800">{r.materiel?.designation || '—'}</span> },
                        { key: 'famille', label: 'Famille', render: (r) => r.materiel?.family?.nom_famille || '—' },
                        { key: 'province', label: 'Province', render: (r) => r.site?.province?.nom_province || '—' },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <div className="flex items-center gap-2">
                                    <button type="button" onClick={() => openEdit(row)} className="p-1.5 text-slate-500 hover:text-[#11508F] cursor-pointer">
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button type="button" onClick={() => confirmDelete(`/admin/immobilisations/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ),
                        },
                    ]}
                    data={immobilisations}
                    emptyMessage="Aucune immobilisation enregistrée."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Modifier l\'immobilisation' : 'Nouvelle immobilisation'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Select label="Désignation (Catalogue)" value={form.data.materiel_id} onChange={(e) => form.setData('materiel_id', e.target.value)} error={form.errors.materiel_id} required>
                        <option value="">Sélectionner un matériel</option>
                        {materiels.map((m) => (
                            <option key={m.id} value={m.id}>{m.designation} {m.marque ? `(${m.marque.nom_marque})` : ''}</option>
                        ))}
                    </Select>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="N° Inventaire (auto si vide)" placeholder="Généré auto : SRM-info-xxxxx / SRM-mat-xxxxx" value={form.data.numero_inventaire} onChange={(e) => form.setData('numero_inventaire', e.target.value)} error={form.errors.numero_inventaire} required={Boolean(editing)} />
                        <Input label="N° Série" value={form.data.numero_serie} onChange={(e) => form.setData('numero_serie', e.target.value)} error={form.errors.numero_serie} required />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select label="État" value={form.data.etat} onChange={(e) => form.setData('etat', e.target.value)}>
                            <option value="bon">Bon état</option>
                            <option value="moyen">État moyen</option>
                            <option value="mauvais">Mauvais état</option>
                        </Select>
                        <Select label="Statut" value={form.data.statut} onChange={(e) => form.setData('statut', e.target.value)}>
                            <option value="en_stock">En stock</option>
                            <option value="affecte">Affecté</option>
                            <option value="maintenance">En maintenance</option>
                            <option value="reforme">Réformé</option>
                        </Select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select label="Site" value={form.data.site_id} onChange={(e) => form.setData('site_id', e.target.value)}>
                            <option value="">Aucun site</option>
                            {sites.map((s) => <option key={s.id} value={s.id}>{s.nom_site}</option>)}
                        </Select>
                        <Input label="Emplacement (Bureau / Salle)" value={form.data.emplacement} onChange={(e) => form.setData('emplacement', e.target.value)} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Date d'acquisition" type="date" value={form.data.date_acquisition} onChange={(e) => form.setData('date_acquisition', e.target.value)} />
                        <Input label="Valeur d'acquisition (MAD)" type="number" step="0.01" value={form.data.valeur_acquisition} onChange={(e) => form.setData('valeur_acquisition', e.target.value)} />
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
