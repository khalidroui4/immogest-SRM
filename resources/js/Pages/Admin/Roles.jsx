import React, { useState } from 'react';
import { confirmDelete } from '@/utils/confirmDelete';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Button from '@/Components/UI/Button';
import Input from '@/Components/UI/Input';
import Modal from '@/Components/UI/Modal';
import DataTable from '@/Components/UI/DataTable';

export default function Roles({ roles, permissions }) {
    const { flash } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);

    const form = useForm({ name: '', description: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        form.post('/admin/roles', {
            onSuccess: () => { form.reset(); setModalOpen(false); },
        });
    };

    return (
        <AdminLayout title="Rôles et permissions" breadcrumb="SRM Patrimoine / Rôles & Permissions">
            <Head title="Rôles et permissions" />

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

            <div className="flex justify-between items-center mb-5">
                <p className="text-sm text-slate-600">
                    <strong>{roles.length}</strong> rôles configurés • <strong>{permissions.length}</strong> permissions système
                </p>
                <Button onClick={() => setModalOpen(true)} variant="primary">
                    <Plus className="h-4 w-4" />
                    Nouveau rôle
                </Button>
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'name', label: 'Nom du rôle', cellClassName: 'font-semibold text-slate-800' },
                        { key: 'slug', label: 'Identifiant', cellClassName: 'font-mono text-xs text-[#11508F]' },
                        { key: 'permissions_count', label: 'Permissions' },
                        { key: 'users_count', label: 'Utilisateurs' },
                        { key: 'description', label: 'Description', cellClassName: 'text-slate-500' },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <button type="button" onClick={() => confirmDelete(`/admin/roles/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            ),
                        },
                    ]}
                    data={roles}
                    emptyMessage="Aucun rôle enregistré."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nouveau rôle">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input label="Nom du rôle" value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} error={form.errors.name} required />
                    <Input label="Description" value={form.data.description} onChange={(e) => form.setData('description', e.target.value)} />
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Créer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
