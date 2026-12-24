import React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';
import Input from '@/Components/UI/Input';
import Button from '@/Components/UI/Button';

export default function Profil({ employee, user }) {
    const { flash } = usePage().props;
    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        passwordForm.put('/admin/profil/password', {
            preserveScroll: true,
            onSuccess: () => passwordForm.reset(),
        });
    };
    const fullName = employee
        ? `${employee.nom || ''} ${employee.prenom || ''}`.trim()
        : (user?.name || `${user?.nom || ''} ${user?.prenom || ''}`.trim() || '—');
    const matricule = employee?.matricule || user?.matricule || '—';

    const infoItems = [
        { label: 'Nom et prénom', value: fullName || '—' },
        { label: 'Matricule', value: matricule },
        { label: 'Fonction', value: employee?.fonction?.nom_fonction || '—' },
        { label: 'Direction', value: employee?.direction?.nom_direction || '—' },
        { label: 'Département', value: employee?.departement?.nom_departement || '—' },
        { label: 'Division', value: employee?.division?.nom_division || '—' },
        { label: 'Service', value: employee?.service?.nom_service || '—' },
        { label: 'Province', value: employee?.province?.nom_province || '—' },
        { label: 'Site', value: employee?.site?.nom_site || '—' },
    ];

    return (
        <AdminLayout>
            <Head title={`Profil — ${fullName}`} />

            <div className="mb-6 flex items-center gap-3">
                {employee && (
                    <Link
                        href="/admin/personnel"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Retour
                    </Link>
                )}
                <div>
                    <h1 className="text-xl font-bold text-[#11508F]">
                        {fullName}
                    </h1>
                    <p className="text-sm text-slate-500">
                        {matricule !== '—' ? matricule : 'Profil professionnel'}
                    </p>
                </div>
            </div>

            <Card>
                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {infoItems.map((item) => (
                        <div key={item.label} className="border-b border-slate-100 pb-3">
                            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                {item.label}
                            </dt>
                            <dd className="mt-1 text-sm font-medium text-slate-800">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </Card>

            {user && (
                <Card className="mt-6 max-w-2xl">
                    <h2 className="text-base font-bold text-[#11508F] mb-1">Modifier le mot de passe</h2>
                    <p className="text-xs text-slate-500 mb-4">Saisissez votre mot de passe actuel puis votre nouveau mot de passe.</p>

                    {flash?.success && (
                        <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                            {flash.success}
                        </div>
                    )}

                    <form onSubmit={handlePasswordSubmit} className="space-y-4">
                        <Input
                            label="Mot de passe actuel"
                            type="password"
                            showPasswordToggle
                            value={passwordForm.data.current_password}
                            onChange={(e) => passwordForm.setData('current_password', e.target.value)}
                            error={passwordForm.errors.current_password}
                            required
                        />
                        <Input
                            label="Nouveau mot de passe"
                            type="password"
                            showPasswordToggle
                            value={passwordForm.data.password}
                            onChange={(e) => passwordForm.setData('password', e.target.value)}
                            error={passwordForm.errors.password}
                            required
                        />
                        <Input
                            label="Confirmer le nouveau mot de passe"
                            type="password"
                            showPasswordToggle
                            value={passwordForm.data.password_confirmation}
                            onChange={(e) => passwordForm.setData('password_confirmation', e.target.value)}
                            error={passwordForm.errors.password_confirmation}
                            required
                        />
                        <div className="flex justify-end pt-2">
                            <Button type="submit" loading={passwordForm.processing}>
                                Mettre à jour
                            </Button>
                        </div>
                    </form>
                </Card>
            )}
        </AdminLayout>
    );
}
