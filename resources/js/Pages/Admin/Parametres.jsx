import React from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Input from '@/Components/UI/Input';
import Button from '@/Components/UI/Button';

export default function Parametres({ user }) {
    const { flash } = usePage().props;

    const form = useForm({
        name: user?.name || '',
        email: user?.email || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        form.put('/admin/parametres/profile');
    };

    return (
        <AdminLayout title="Paramètres" breadcrumb="SRM Patrimoine / Paramètres">
            <Head title="Paramètres" />

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            <Card title="Profil Super Administrateur" subtitle="Informations du compte connecté" className="max-w-xl">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input label="Matricule" value={user?.matricule || ''} disabled className="bg-slate-50" />
                    <Input label="Nom complet" value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} error={form.errors.name} required />
                    <Input label="Email" type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} error={form.errors.email} required />
                    <div className="pt-2">
                        <Button type="submit" loading={form.processing}>Mettre à jour le profil</Button>
                    </div>
                </form>
            </Card>
        </AdminLayout>
    );
}
