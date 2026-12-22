import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Construction, ArrowLeft } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import Card from '@/Components/UI/Card';

export default function ModulePlaceholder({ title = 'Module en cours de développement', description }) {
    return (
        <AdminLayout title={title} breadcrumb={`SRM Patrimoine / ${title}`}>
            <Head title={title} />

            <Card className="max-w-2xl mx-auto mt-8">
                <div className="text-center py-8 px-4">
                    <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-[#11508F]/10 text-[#11508F] mb-4">
                        <Construction className="h-7 w-7" />
                    </div>
                    <h2 className="text-lg font-bold text-slate-800">{title}</h2>
                    <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
                        {description ||
                            'Ce module est en cours de préparation dans le cadre du déploiement progressif de SRM Patrimoine.'}
                    </p>
                    <div className="mt-6">
                        <Link
                            href="/admin/dashboard"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[#11508F] text-white hover:bg-[#0d3f73] transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Retour au tableau de bord
                        </Link>
                    </div>
                </div>
            </Card>
        </AdminLayout>
    );
}
