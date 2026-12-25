import React, { useMemo, useState } from 'react';
import { confirmDelete } from '@/utils/confirmDelete';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { Plus, Pencil, Trash2, Eye } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Button from '@/Components/UI/Button';
import Input from '@/Components/UI/Input';
import Select from '@/Components/UI/Select';
import Modal from '@/Components/UI/Modal';
import DataTable from '@/Components/UI/DataTable';
import StatusBadge from '@/Components/UI/StatusBadge';
import FilterPanel from '@/Components/UI/FilterPanel';

const STATUT_LABELS = {
    en_stock: 'En stock',
    affecte: 'Affecté',
    maintenance: 'En maintenance',
    reforme: 'Réformé',
};

export default function Immobilisations({ immobilisations, materiels, sites, provinces = [] }) {
    const { flash } = usePage().props;
    const [invFilter, setInvFilter] = useState('');
    const [serieFilter, setSerieFilter] = useState('');
    const [materielFilter, setMaterielFilter] = useState('');
    const [etatFilter, setEtatFilter] = useState('');
    const [statutFilter, setStatutFilter] = useState('');
    const [siteFilter, setSiteFilter] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const filteredImmobilisations = useMemo(() => {
        const invQ = invFilter.trim().toLowerCase();
        const serQ = serieFilter.trim().toLowerCase();
        return immobilisations.filter((item) => {
            if (invQ && !(item.numero_inventaire || '').toLowerCase().includes(invQ)) return false;
            if (serQ && !(item.numero_serie || '').toLowerCase().includes(serQ)) return false;
            if (materielFilter && String(item.materiel_id) !== materielFilter) return false;
            if (etatFilter && item.etat !== etatFilter) return false;
            if (statutFilter && item.statut !== statutFilter) return false;
            if (siteFilter && String(item.site_id) !== siteFilter) return false;
            return true;
        });
    }, [immobilisations, invFilter, serieFilter, materielFilter, etatFilter, statutFilter, siteFilter]);

    const activeFilterCount = [invFilter, serieFilter, materielFilter, etatFilter, statutFilter, siteFilter].filter(Boolean).length;
    const resetFilters = () => {
        setInvFilter('');
        setSerieFilter('');
        setMaterielFilter('');
        setEtatFilter('');
        setStatutFilter('');
        setSiteFilter('');
    };

    const form = useForm({
        materiel_id: '',
        numero_inventaire: '',
        numero_serie: '',
        date_acquisition: '',
        valeur_acquisition: '',
        statut: 'en_stock',
        province_id: '',
        site_id: '',
        emplacement: '',
    });

    const availableSites = useMemo(() => {
        if (!form.data.province_id) return [];
        return sites.filter((s) => String(s.province_id) === String(form.data.province_id));
    }, [sites, form.data.province_id]);

    const handleSearch = (e) => {
        const val = e.target.value;
        setSearch(val);
        router.get('/admin/immobilisations', { search: val }, { preserveState: true, replace: true });
    };

    const openCreate = () => {
        setEditing(null);
        form.reset();
        form.setData({ ...form.data, statut: 'en_stock', province_id: '', site_id: '' });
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
            statut: item.statut,
            province_id: item.site?.province_id || '',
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

            <div className="flex justify-end mb-4">
                <Button onClick={openCreate} variant="primary">
                    <Plus className="h-4 w-4" />
                    Ajouter une immobilisation
                </Button>
            </div>

            <FilterPanel activeCount={activeFilterCount} onReset={resetFilters}>
                <Input label="N° Inventaire" placeholder="Ex : SRM-info..." value={invFilter} onChange={(e) => setInvFilter(e.target.value)} required={false} />
                <Input label="N° Série" placeholder="Filtrer par N° série..." value={serieFilter} onChange={(e) => setSerieFilter(e.target.value)} required={false} />
                <Select label="Matériel" value={materielFilter} onChange={(e) => setMaterielFilter(e.target.value)} required={false}>
                    <option value="">Tous les matériels</option>
                    {materiels.map((m) => <option key={m.id} value={m.id}>{m.designation}</option>)}
                </Select>
                <Select label="État" value={etatFilter} onChange={(e) => setEtatFilter(e.target.value)} required={false}>
                    <option value="">Tous les états</option>
                    <option value="bon">Bon état</option>
                    <option value="moyen">État moyen</option>
                    <option value="mauvais">Mauvais état</option>
                </Select>
                <Select label="Statut" value={statutFilter} onChange={(e) => setStatutFilter(e.target.value)} required={false}>
                    <option value="">Tous les statuts</option>
                    <option value="en_stock">En stock</option>
                    <option value="affecte">Affecté</option>
                    <option value="maintenance">En maintenance</option>
                    <option value="reforme">Réformé</option>
                </Select>
                <Select label="Site" value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)} required={false}>
                    <option value="">Tous les sites</option>
                    {sites.map((s) => <option key={s.id} value={s.id}>{s.nom_site}</option>)}
                </Select>
            </FilterPanel>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'numero_serie', label: 'Numéro de série', render: (r) => r.numero_serie || '—' },
                        { key: 'numero_inventaire', label: 'Numéro d\'inventaire', cellClassName: 'font-mono text-xs font-semibold text-[#11508F]' },
                        { key: 'materiel', label: 'Désignation du matériel', render: (r) => <span className="font-medium text-slate-800">{r.materiel?.designation || '—'}</span> },
                        { key: 'marque', label: 'Marque', render: (r) => r.materiel?.marque?.nom_marque || '—' },
                        { key: 'modele', label: 'Modèle', render: (r) => r.materiel?.modele?.nom_modele || '—' },
                        { key: 'famille', label: 'Famille', render: (r) => r.materiel?.family?.nom_famille || '—' },
                        { key: 'caracteristiques', label: 'Caractéristiques', render: (r) => r.materiel?.caracteristiques || r.materiel?.modele?.caracteristiques || '—', cellClassName: 'text-slate-500 max-w-xs truncate' },
                        { key: 'statut', label: 'Statut', render: (r) => <StatusBadge status={r.statut} label={STATUT_LABELS[r.statut] || r.statut} /> },
                        { key: 'province', label: 'Province', render: (r) => r.site?.province?.nom_province || '—' },
                        { key: 'site', label: 'Site', render: (r) => r.site?.nom_site || '—' },
                        { key: 'emplacement', label: 'Emplacement', render: (r) => r.emplacement || '—' },
                        { key: 'date_acquisition', label: 'Date acquisition', render: (r) => r.date_acquisition?.slice(0, 10) || '—' },
                        { key: 'valeur_acquisition', label: 'Valeur', render: (r) => r.valeur_acquisition ? `${Number(r.valeur_acquisition).toLocaleString('fr-FR')} DH` : '—' },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <div className="flex items-center gap-2">
                                    <Link href={`/admin/immobilisations/${row.id}`} className="p-1.5 text-slate-500 hover:text-[#57B24A]" title="Voir les détails">
                                        <Eye className="h-4 w-4" />
                                    </Link>
                                    <button type="button" onClick={() => openEdit(row)} className="p-1.5 text-slate-500 hover:text-[#11508F] cursor-pointer" title="Modifier">
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button type="button" onClick={() => confirmDelete(`/admin/immobilisations/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ),
                        },
                    ]}
                    data={filteredImmobilisations}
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
                        <Input label="N° Inventaire" placeholder="Ex : SRM-info-12345" value={form.data.numero_inventaire} onChange={(e) => form.setData('numero_inventaire', e.target.value)} error={form.errors.numero_inventaire} required />
                        <Input label="N° Série" value={form.data.numero_serie} onChange={(e) => form.setData('numero_serie', e.target.value)} error={form.errors.numero_serie} required />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select label="Statut" value={form.data.statut} onChange={(e) => form.setData('statut', e.target.value)}>
                            <option value="en_stock">En stock</option>
                            <option value="affecte">Affecté</option>
                            <option value="maintenance">En maintenance</option>
                        </Select>
                        <Input label="Emplacement (Bureau / Salle)" value={form.data.emplacement} onChange={(e) => form.setData('emplacement', e.target.value)} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select
                            label="Province"
                            value={form.data.province_id}
                            onChange={(e) => form.setData((prev) => ({ ...prev, province_id: e.target.value, site_id: '' }))}
                            required
                        >
                            <option value="">Sélectionner une province</option>
                            {provinces.map((p) => <option key={p.id} value={p.id}>{p.nom_province}</option>)}
                        </Select>
                        <Select
                            label="Site"
                            value={form.data.site_id}
                            onChange={(e) => form.setData('site_id', e.target.value)}
                            disabled={!form.data.province_id}
                            required
                        >
                            <option value="">
                                {form.data.province_id ? 'Sélectionner un site' : "Choisissez d'abord une province"}
                            </option>
                            {availableSites.map((s) => <option key={s.id} value={s.id}>{s.nom_site}</option>)}
                        </Select>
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
