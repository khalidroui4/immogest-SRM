import React, { useState } from 'react';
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
import SearchInput from '@/Components/UI/SearchInput';

export default function Personnel({ employees, directions, fonctions, sites, filters }) {
    const { flash } = usePage().props;
    const [search, setSearch] = useState(filters?.search || '');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const form = useForm({
        matricule: '',
        nom: '',
        prenom: '',
        direction_id: '',
        fonction_id: '',
        site_id: '',
        email: '',
        telephone: '',
        statut: 'actif',
    });

    const handleSearch = (e) => {
        const val = e.target.value;
        setSearch(val);
        router.get('/admin/personnel', { search: val }, { preserveState: true, replace: true });
    };

    const openCreate = () => {
        setEditing(null);
        form.reset();
        form.setData('statut', 'actif');
        setModalOpen(true);
    };

    const openEdit = (emp) => {
        setEditing(emp);
        form.setData({
            matricule: emp.matricule,
            nom: emp.nom,
            prenom: emp.prenom,
            direction_id: emp.direction_id || '',
            fonction_id: emp.fonction_id || '',
            site_id: emp.site_id || '',
            email: emp.email || '',
            telephone: emp.telephone || '',
            statut: emp.statut,
        });
        setModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editing) {
            form.put(`/admin/personnel/${editing.id}`, { onSuccess: () => setModalOpen(false) });
        } else {
            form.post('/admin/personnel', { onSuccess: () => { form.reset(); setModalOpen(false); } });
        }
    };

    return (
        <AdminLayout>
            <Head title="Gestion du personnel" />

            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl font-bold text-[#11508F]">Gestion du personnel</h1>
                    <p className="text-sm text-slate-500">Liste des employés SRM Souss-Massa</p>
                </div>
                <Button onClick={openCreate} variant="primary">
                    <Plus className="h-4 w-4" />
                    Nouvel employé
                </Button>
            </div>

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            <div className="mb-5">
                <SearchInput
                    value={search}
                    onChange={handleSearch}
                    placeholder="Rechercher par matricule, nom..."
                    className="w-full sm:w-72"
                />
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'nom', label: 'Nom', cellClassName: 'font-semibold text-slate-800' },
                        { key: 'prenom', label: 'Prénom', cellClassName: 'font-medium text-slate-800' },
                        { key: 'fonction', label: 'Fonction', render: (r) => r.fonction?.nom_fonction || '—' },
                        { key: 'matricule', label: 'Matricule', cellClassName: 'font-mono text-xs font-semibold text-[#11508F]' },
                        { key: 'direction', label: 'Direction', render: (r) => r.direction?.nom_direction || '—' },
                        { key: 'departement', label: 'Département', render: (r) => r.departement?.nom_departement || '—' },
                        { key: 'division', label: 'Division', render: (r) => r.division?.nom_division || '—' },
                        { key: 'service', label: 'Service', render: (r) => r.service?.nom_service || '—' },
                        { key: 'province', label: 'Province', render: (r) => r.province?.nom_province || '—' },
                        { key: 'site', label: 'Site', render: (r) => r.site?.nom_site || '—' },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <div className="flex items-center gap-1.5">
                                    <Link href={`/admin/personnel/${row.id}`} className="p-1.5 text-slate-500 hover:text-[#57B24A]" title="Voir le profil">
                                        <Eye className="h-4 w-4" />
                                    </Link>
                                    <button type="button" onClick={() => openEdit(row)} className="p-1.5 text-slate-500 hover:text-[#11508F] cursor-pointer" title="Modifier">
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button type="button" onClick={() => confirmDelete(`/admin/personnel/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer" title="Supprimer">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ),
                        },
                    ]}
                    data={employees}
                    emptyMessage="Aucun employé enregistré."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Modifier l\'employé' : 'Nouvel employé'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Matricule" value={form.data.matricule} onChange={(e) => form.setData('matricule', e.target.value)} error={form.errors.matricule} required />
                        <Select label="Statut" value={form.data.statut} onChange={(e) => form.setData('statut', e.target.value)}>
                            <option value="actif">Actif</option>
                            <option value="inactif">Inactif</option>
                        </Select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Nom" value={form.data.nom} onChange={(e) => form.setData('nom', e.target.value)} error={form.errors.nom} required />
                        <Input label="Prénom" value={form.data.prenom} onChange={(e) => form.setData('prenom', e.target.value)} error={form.errors.prenom} required />
                    </div>
                    <Select label="Direction" value={form.data.direction_id} onChange={(e) => form.setData('direction_id', e.target.value)}>
                        <option value="">Aucune direction</option>
                        {directions.map((d) => <option key={d.id} value={d.id}>{d.nom_direction}</option>)}
                    </Select>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select label="Fonction" value={form.data.fonction_id} onChange={(e) => form.setData('fonction_id', e.target.value)}>
                            <option value="">Aucune fonction</option>
                            {fonctions.map((f) => <option key={f.id} value={f.id}>{f.nom_fonction}</option>)}
                        </Select>
                        <Select label="Site" value={form.data.site_id} onChange={(e) => form.setData('site_id', e.target.value)}>
                            <option value="">Aucun site</option>
                            {sites.map((s) => <option key={s.id} value={s.id}>{s.nom_site}</option>)}
                        </Select>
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
