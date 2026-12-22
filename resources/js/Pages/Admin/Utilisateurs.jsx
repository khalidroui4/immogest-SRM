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

export default function Utilisateurs({ users, roles, employees }) {
    const { flash } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);

    const form = useForm({
        matricule: '',
        nom: '',
        prenom: '',
        email: '',
        role_id: '',
        employee_id: '',
        statut: 'actif',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        form.post('/admin/utilisateurs', {
            onSuccess: () => { form.reset(); setModalOpen(false); },
        });
    };

    return (
        <AdminLayout title="Gestion des utilisateurs" breadcrumb="SRM Patrimoine / Utilisateurs">
            <Head title="Gestion des utilisateurs" />

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}
            {flash?.error && (
                <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    {flash.error}
                </div>
            )}

            <div className="flex justify-end mb-5">
                <Button onClick={() => setModalOpen(true)} variant="primary">
                    <Plus className="h-4 w-4" />
                    Nouvel utilisateur
                </Button>
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'matricule', label: 'Matricule', cellClassName: 'font-mono text-xs font-semibold text-[#11508F]' },
                        { key: 'name', label: 'Nom complet', cellClassName: 'font-medium text-slate-800' },
                        { key: 'email', label: 'Email', cellClassName: 'text-slate-500' },
                        { key: 'role', label: 'Rôle', render: (r) => r.roles?.[0]?.name || r.role || '—' },
                        { key: 'statut', label: 'Statut', render: (r) => <StatusBadge status={r.statut || 'actif'} label={r.statut === 'inactif' ? 'Inactif' : 'Actif'} /> },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <button type="button" onClick={() => confirmDelete(`/admin/utilisateurs/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            ),
                        },
                    ]}
                    data={users}
                    emptyMessage="Aucun utilisateur enregistré."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nouvel utilisateur">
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
                        <Input label="Prénom" value={form.data.prenom} onChange={(e) => form.setData('prenom', e.target.value)} />
                    </div>
                    <Input label="Email" type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} error={form.errors.email} required />
                    <Select label="Rôle" value={form.data.role_id} onChange={(e) => form.setData('role_id', e.target.value)} error={form.errors.role_id} required>
                        <option value="">Sélectionner un rôle</option>
                        {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </Select>
                    <Select label="Employé associé (optionnel)" value={form.data.employee_id} onChange={(e) => form.setData('employee_id', e.target.value)}>
                        <option value="">Aucun</option>
                        {employees.map((e) => <option key={e.id} value={e.id}>{e.matricule} — {e.nom} {e.prenom}</option>)}
                    </Select>
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Créer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
