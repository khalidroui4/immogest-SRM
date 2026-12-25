import React, { useMemo, useState } from 'react';
import { confirmDelete } from '@/utils/confirmDelete';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Button from '@/Components/UI/Button';
import Input from '@/Components/UI/Input';
import Select from '@/Components/UI/Select';
import Modal from '@/Components/UI/Modal';
import DataTable from '@/Components/UI/DataTable';

const TABS = [
    { id: 'directions', label: 'Directions', collection: 'directions', name: 'nom_direction', parent: (r) => r.sites?.map((s) => s.nom_site).join(', ') || 'Aucun site associé' },
    { id: 'departements', label: 'Départements', collection: 'departements', name: 'nom_departement', parent: (r) => r.direction?.nom_direction || '—' },
    { id: 'divisions', label: 'Divisions', collection: 'divisions', name: 'nom_division', parent: (r) => r.departement?.nom_departement || '—' },
    { id: 'services', label: 'Services', collection: 'services', name: 'nom_service', parent: (r) => r.division?.nom_division || '—' },
    { id: 'fonctions', label: 'Fonctions', collection: 'fonctions', name: 'nom_fonction' },
    { id: 'provinces', label: 'Provinces', collection: 'provinces', name: 'nom_province', parent: (r) => `${r.sites_count || 0} site(s)` },
    { id: 'sites', label: 'Sites', collection: 'sites', name: 'nom_site', parent: (r) => r.province?.nom_province || '—' },
];

const EMPTY = {
    directions: { nom_direction: '', description: '', site_ids: [] },
    departements: { nom_departement: '', direction_id: '', description: '' },
    divisions: { nom_division: '', departement_id: '', description: '' },
    services: { nom_service: '', division_id: '', description: '' },
    fonctions: { nom_fonction: '', description: '' },
    provinces: { nom_province: '' },
    sites: { nom_site: '', code_site: '', province_id: '', adresse: '' },
};

export default function Organisation({ directions = [], departements = [], divisions = [], services = [], fonctions = [], provinces = [], sites = [] }) {
    const { flash } = usePage().props;
    const [tab, setTab] = useState('directions');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const form = useForm({});
    const current = TABS.find((item) => item.id === tab);
    const rows = useMemo(() => ({ directions, departements, divisions, services, fonctions, provinces, sites })[current.collection], [current, directions, departements, divisions, services, fonctions, provinces, sites]);

    const openCreate = () => {
        setEditing(null);
        form.clearErrors();
        form.setData({ ...EMPTY[tab] });
        setModalOpen(true);
    };

    const openEdit = (row) => {
        setEditing(row);
        form.clearErrors();
        const values = { ...EMPTY[tab] };
        Object.keys(values).forEach((key) => {
            if (key === 'site_ids') values[key] = (row.sites || []).map((site) => site.id);
            else values[key] = row[key] ?? '';
        });
        form.setData(values);
        setModalOpen(true);
    };

    const submit = (event) => {
        event.preventDefault();
        const url = `/admin/organisation/${tab}${editing ? `/${editing.id}` : ''}`;
        const options = { onSuccess: () => setModalOpen(false) };
        if (editing) form.put(url, options);
        else form.post(url, options);
    };

    const entityLabel = current.label.slice(0, -1);
    const nameFields = {
        directions: ['nom_direction', 'Nom de la direction'],
        departements: ['nom_departement', 'Nom du département'],
        divisions: ['nom_division', 'Nom de la division'],
        services: ['nom_service', 'Nom du service'],
        fonctions: ['nom_fonction', 'Nom de la fonction'],
        provinces: ['nom_province', 'Nom de la province'],
        sites: ['nom_site', 'Nom du site'],
    };
    const [nameKey, nameLabel] = nameFields[tab];

    const parentField = {
        departements: { key: 'direction_id', label: 'Direction', options: directions, text: 'nom_direction' },
        divisions: { key: 'departement_id', label: 'Département', options: departements, text: 'nom_departement' },
        services: { key: 'division_id', label: 'Division', options: divisions, text: 'nom_division' },
        sites: { key: 'province_id', label: 'Province', options: provinces, text: 'nom_province' },
    }[tab];

    return (
        <AdminLayout title="Organisation" breadcrumb="SRM Patrimoine / Organisation">
            <Head title="Organisation" />
            {flash?.success && <div className="mb-4 rounded-lg border border-[#57B24A]/30 bg-[#57B24A]/10 px-4 py-3 text-sm text-[#3d8a32]">{flash.success}</div>}
            {flash?.error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{flash.error}</div>}

            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                    {TABS.map((item) => (
                        <button key={item.id} type="button" onClick={() => setTab(item.id)} className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${tab === item.id ? 'bg-[#11508F] text-white' : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'}`}>
                            {item.label} ({({ directions, departements, divisions, services, fonctions, provinces, sites })[item.collection].length})
                        </button>
                    ))}
                </div>
                <Button onClick={openCreate} variant="primary"><Plus className="h-4 w-4" />Ajouter</Button>
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: current.name, label: current.label, cellClassName: 'font-semibold text-slate-800' },
                        ...(current.parent ? [{ key: 'parent', label: tab === 'directions' ? 'Sites associés' : 'Parent', render: current.parent }] : []),
                        ...(tab === 'directions' ? [{ key: 'departements_count', label: 'Départements' }] : []),
                        ...(tab === 'departements' ? [{ key: 'divisions_count', label: 'Divisions' }] : []),
                        ...(tab === 'divisions' ? [{ key: 'services_count', label: 'Services' }] : []),
                        ...(tab === 'sites' ? [{ key: 'code_site', label: 'Code' }, { key: 'adresse', label: 'Adresse' }] : []),
                        {
                            key: 'actions', label: 'Actions',
                            render: (row) => <div className="flex items-center gap-2">
                                <button type="button" onClick={() => openEdit(row)} className="p-1.5 text-slate-500 hover:text-[#11508F]" title="Modifier"><Pencil className="h-4 w-4" /></button>
                                <button type="button" onClick={() => confirmDelete(`/admin/organisation/${tab}/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600" title="Supprimer"><Trash2 className="h-4 w-4" /></button>
                            </div>,
                        },
                    ]}
                    data={rows}
                    emptyMessage={`Aucun élément enregistré dans ${current.label.toLowerCase()}.`}
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={`${editing ? 'Modifier' : 'Ajouter'} ${entityLabel.toLowerCase()}`}>
                <form onSubmit={submit} className="space-y-4">
                    {parentField && <Select label={parentField.label} value={form.data[parentField.key] || ''} onChange={(e) => form.setData(parentField.key, e.target.value)} error={form.errors[parentField.key]} required>
                        <option value="">Sélectionner {parentField.label.toLowerCase()}</option>
                        {parentField.options.map((item) => <option key={item.id} value={item.id}>{item[parentField.text]}</option>)}
                    </Select>}
                    <Input label={nameLabel} value={form.data[nameKey] || ''} onChange={(e) => form.setData(nameKey, e.target.value)} error={form.errors[nameKey]} required />

                    {tab === 'directions' && <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">Sites associés</label>
                        <div className="max-h-44 overflow-y-auto rounded-lg border border-slate-200 divide-y divide-slate-100">
                            {sites.map((site) => <label key={site.id} className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700">
                                <input type="checkbox" checked={(form.data.site_ids || []).some((id) => String(id) === String(site.id))} onChange={(e) => {
                                    const selected = form.data.site_ids || [];
                                    form.setData('site_ids', e.target.checked ? [...selected, site.id] : selected.filter((id) => String(id) !== String(site.id)));
                                }} className="rounded border-slate-300 text-[#11508F]" />
                                {site.nom_site} <span className="text-xs text-slate-400">({site.province?.nom_province || 'Province non précisée'})</span>
                            </label>)}
                        </div>
                        {form.errors.site_ids && <p className="text-xs font-medium text-red-600">{form.errors.site_ids}</p>}
                    </div>}

                    {tab === 'sites' && <>
                        <Input label="Code du site" value={form.data.code_site || ''} onChange={(e) => form.setData('code_site', e.target.value)} error={form.errors.code_site} required={false} />
                        <Input label="Adresse" value={form.data.adresse || ''} onChange={(e) => form.setData('adresse', e.target.value)} error={form.errors.adresse} required={false} />
                    </>}
                    {['directions', 'departements', 'divisions', 'services', 'fonctions'].includes(tab) && <Input label="Description" value={form.data.description || ''} onChange={(e) => form.setData('description', e.target.value)} error={form.errors.description} required={false} />}
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
