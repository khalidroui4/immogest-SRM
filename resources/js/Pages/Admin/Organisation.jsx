import React, { useState } from 'react';
import { confirmDelete } from '@/utils/confirmDelete';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Plus, Trash2, Pencil } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Button from '@/Components/UI/Button';
import Input from '@/Components/UI/Input';
import Select from '@/Components/UI/Select';
import Modal from '@/Components/UI/Modal';
import DataTable from '@/Components/UI/DataTable';

export default function Organisation({ directions, departements, fonctions, provinces, sites }) {
    const { flash } = usePage().props;
    const [tab, setTab] = useState('directions');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingDirection, setEditingDirection] = useState(null);

    const dirForm = useForm({ nom_direction: '', description: '' });
    const deptForm = useForm({ nom_departement: '', direction_id: '', description: '' });
    const funcForm = useForm({ nom_fonction: '', description: '' });
    const siteForm = useForm({ nom_site: '', code_site: '', province_id: '', adresse: '' });

    const openAddModal = () => {
        setEditingDirection(null);
        dirForm.reset();
        deptForm.reset();
        funcForm.reset();
        siteForm.reset();
        setModalOpen(true);
    };

    const openEditDirection = (dir) => {
        setEditingDirection(dir);
        dirForm.setData({ nom_direction: dir.nom_direction, description: dir.description || '' });
        setModalOpen(true);
    };

    const submitDirection = (e) => {
        e.preventDefault();
        if (editingDirection) {
            dirForm.put(`/admin/organisation/directions/${editingDirection.id}`, {
                onSuccess: () => setModalOpen(false),
            });
        } else {
            dirForm.post('/admin/organisation/directions', {
                onSuccess: () => {
                    dirForm.reset();
                    setModalOpen(false);
                },
            });
        }
    };

    const tabs = [
        { id: 'directions', label: `Directions (${directions.length})` },
        { id: 'departements', label: `Départements (${departements.length})` },
        { id: 'fonctions', label: `Fonctions (${fonctions.length})` },
        { id: 'sites', label: `Sites & Provinces (${sites.length})` },
    ];

    return (
        <AdminLayout title="Organisation" breadcrumb="SRM Patrimoine / Organisation">
            <Head title="Organisation" />

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex flex-wrap gap-2">
                    {tabs.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setTab(t.id)}
                            className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                                tab === t.id
                                    ? 'bg-[#11508F] text-white'
                                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                <Button onClick={openAddModal} variant="primary">
                    <Plus className="h-4 w-4" />
                    Ajouter
                </Button>
            </div>

            {tab === 'directions' && (
                <Card bodyClassName="p-0">
                    <DataTable
                        columns={[
                            { key: 'nom_direction', label: 'Nom de la direction', cellClassName: 'font-semibold text-slate-800' },
                            { key: 'departements_count', label: 'Départements' },
                            { key: 'description', label: 'Description', cellClassName: 'text-slate-500' },
                            {
                                key: 'actions',
                                label: 'Actions',
                                render: (row) => (
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => openEditDirection(row)}
                                            className="p-1.5 text-slate-500 hover:text-[#11508F] cursor-pointer"
                                            title="Modifier"
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => confirmDelete(`/admin/organisation/directions/${row.id}`)}
                                            className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
                                            title="Supprimer"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                ),
                            },
                        ]}
                        data={directions}
                        emptyMessage="Aucune direction enregistrée."
                    />
                </Card>
            )}

            {tab === 'departements' && (
                <Card bodyClassName="p-0">
                    <DataTable
                        columns={[
                            { key: 'nom_departement', label: 'Département', cellClassName: 'font-semibold text-slate-800' },
                            { key: 'direction', label: 'Direction', render: (r) => r.direction?.nom_direction || '—' },
                            { key: 'description', label: 'Description', cellClassName: 'text-slate-500' },
                            {
                                key: 'actions',
                                label: 'Actions',
                                render: (row) => (
                                    <button
                                        type="button"
                                        onClick={() => confirmDelete(`/admin/organisation/departements/${row.id}`)}
                                        className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                ),
                            },
                        ]}
                        data={departements}
                        emptyMessage="Aucun département enregistré."
                    />
                </Card>
            )}

            {tab === 'fonctions' && (
                <Card bodyClassName="p-0">
                    <DataTable
                        columns={[
                            { key: 'nom_fonction', label: 'Fonction professionnelle', cellClassName: 'font-semibold text-slate-800' },
                            { key: 'description', label: 'Description', cellClassName: 'text-slate-500' },
                            {
                                key: 'actions',
                                label: 'Actions',
                                render: (row) => (
                                    <button
                                        type="button"
                                        onClick={() => confirmDelete(`/admin/organisation/fonctions/${row.id}`)}
                                        className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                ),
                            },
                        ]}
                        data={fonctions}
                        emptyMessage="Aucune fonction enregistrée."
                    />
                </Card>
            )}

            {tab === 'sites' && (
                <Card bodyClassName="p-0">
                    <DataTable
                        columns={[
                            { key: 'code_site', label: 'Code', cellClassName: 'font-mono text-xs' },
                            { key: 'nom_site', label: 'Nom du site', cellClassName: 'font-semibold text-slate-800' },
                            { key: 'province', label: 'Province', render: (r) => r.province?.nom_province || '—' },
                            { key: 'adresse', label: 'Adresse', cellClassName: 'text-slate-500' },
                            {
                                key: 'actions',
                                label: 'Actions',
                                render: (row) => (
                                    <button
                                        type="button"
                                        onClick={() => confirmDelete(`/admin/organisation/sites/${row.id}`)}
                                        className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                ),
                            },
                        ]}
                        data={sites}
                        emptyMessage="Aucun site enregistré."
                    />
                </Card>
            )}

            <Modal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title={
                    tab === 'directions'
                        ? editingDirection ? 'Modifier la direction' : 'Nouvelle direction'
                        : tab === 'departements'
                        ? 'Nouveau département'
                        : tab === 'fonctions'
                        ? 'Nouvelle fonction'
                        : 'Nouveau site'
                }
            >
                {tab === 'directions' && (
                    <form onSubmit={submitDirection} className="space-y-4">
                        <Input
                            label="Nom de la direction"
                            value={dirForm.data.nom_direction}
                            onChange={(e) => dirForm.setData('nom_direction', e.target.value)}
                            error={dirForm.errors.nom_direction}
                            required
                        />
                        <Input
                            label="Description"
                            value={dirForm.data.description}
                            onChange={(e) => dirForm.setData('description', e.target.value)}
                        />
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                            <Button type="submit" loading={dirForm.processing}>Enregistrer</Button>
                        </div>
                    </form>
                )}

                {tab === 'departements' && (
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            deptForm.post('/admin/organisation/departements', {
                                onSuccess: () => { deptForm.reset(); setModalOpen(false); },
                            });
                        }}
                        className="space-y-4"
                    >
                        <Select
                            label="Direction"
                            value={deptForm.data.direction_id}
                            onChange={(e) => deptForm.setData('direction_id', e.target.value)}
                            error={deptForm.errors.direction_id}
                            required
                        >
                            <option value="">Sélectionner une direction</option>
                            {directions.map((d) => (
                                <option key={d.id} value={d.id}>{d.nom_direction}</option>
                            ))}
                        </Select>
                        <Input
                            label="Nom du département"
                            value={deptForm.data.nom_departement}
                            onChange={(e) => deptForm.setData('nom_departement', e.target.value)}
                            error={deptForm.errors.nom_departement}
                            required
                        />
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                            <Button type="submit" loading={deptForm.processing}>Enregistrer</Button>
                        </div>
                    </form>
                )}

                {tab === 'fonctions' && (
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            funcForm.post('/admin/organisation/fonctions', {
                                onSuccess: () => { funcForm.reset(); setModalOpen(false); },
                            });
                        }}
                        className="space-y-4"
                    >
                        <Input
                            label="Nom de la fonction"
                            value={funcForm.data.nom_fonction}
                            onChange={(e) => funcForm.setData('nom_fonction', e.target.value)}
                            error={funcForm.errors.nom_fonction}
                            required
                        />
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                            <Button type="submit" loading={funcForm.processing}>Enregistrer</Button>
                        </div>
                    </form>
                )}

                {tab === 'sites' && (
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            siteForm.post('/admin/organisation/sites', {
                                onSuccess: () => { siteForm.reset(); setModalOpen(false); },
                            });
                        }}
                        className="space-y-4"
                    >
                        <Select
                            label="Province"
                            value={siteForm.data.province_id}
                            onChange={(e) => siteForm.setData('province_id', e.target.value)}
                            error={siteForm.errors.province_id}
                            required
                        >
                            <option value="">Sélectionner une province</option>
                            {provinces.map((p) => (
                                <option key={p.id} value={p.id}>{p.nom_province}</option>
                            ))}
                        </Select>
                        <Input
                            label="Nom du site"
                            value={siteForm.data.nom_site}
                            onChange={(e) => siteForm.setData('nom_site', e.target.value)}
                            error={siteForm.errors.nom_site}
                            required
                        />
                        <Input
                            label="Code site"
                            value={siteForm.data.code_site}
                            onChange={(e) => siteForm.setData('code_site', e.target.value)}
                            error={siteForm.errors.code_site}
                        />
                        <Input
                            label="Adresse"
                            value={siteForm.data.adresse}
                            onChange={(e) => siteForm.setData('adresse', e.target.value)}
                        />
                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                            <Button type="submit" loading={siteForm.processing}>Enregistrer</Button>
                        </div>
                    </form>
                )}
            </Modal>
        </AdminLayout>
    );
}
