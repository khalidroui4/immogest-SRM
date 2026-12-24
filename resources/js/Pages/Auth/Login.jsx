import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { User, Lock, LogIn, AlertCircle } from 'lucide-react';
import AuthLayout from '@/Layouts/AuthLayout';
import Input from '@/Components/UI/Input';
import Button from '@/Components/UI/Button';

export default function Login({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        nom: '',
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/login');
    };

    const hasGeneralError = errors.auth || errors.general;

    return (
        <AuthLayout>
            <Head title="Connexion" />

            <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-800">
                    Connexion à votre espace
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                    Veuillez saisir votre nom et votre mot de passe (matricule par défaut) pour accéder à la plateforme.
                </p>
            </div>

            {status && (
                <div className="mb-5 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {status}
                </div>
            )}

            {hasGeneralError && (
                <div className="mb-5 flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
                    <span>{errors.auth || errors.general}</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <Input
                    id="nom"
                    name="nom"
                    type="text"
                    label="Nom"
                    placeholder="Ex : BENALI"
                    icon={User}
                    value={data.nom}
                    onChange={(e) => setData('nom', e.target.value)}
                    error={errors.nom}
                    autoComplete="family-name"
                    autoFocus
                    required
                />

                <Input
                    id="password"
                    name="password"
                    type="password"
                    label="Mot de passe"
                    placeholder="Saisissez votre mot de passe"
                    icon={Lock}
                    showPasswordToggle
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    autoComplete="current-password"
                    required
                />

                <div className="pt-1">
                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        loading={processing}
                        className="w-full"
                    >
                        {!processing && <LogIn className="h-4 w-4" />}
                        {processing ? 'Connexion en cours...' : 'Se connecter'}
                    </Button>
                </div>
            </form>
        </AuthLayout>
    );
}
