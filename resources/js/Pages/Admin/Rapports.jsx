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

export default function Rapports({ documents, summary }) {
    const { flash } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);

    const form = useForm({
        type_document: 'affectation',
        titre: '',
        chemin_fichier: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        form.post('/admin/rapports', {
            onSuccess: () => { form.reset(); setModalOpen(false); },
        });
    };

    return (
        <AdminLayout title="Documents et rapports" breadcrumb="SRM Patrimoine / Documents & Rapports">
            <Head title="Documents et rapports" />

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                <Card><p className="text-xs text-slate-500">Immobilisations</p><p className="text-xl font-bold text-[#11508F] mt-1">{summary.total_assets}</p></Card>
                <Card><p className="text-xs text-slate-500">Valeur totale (MAD)</p><p className="text-xl font-bold text-[#57B24A] mt-1">{Number(summary.total_value).toLocaleString('fr-FR')}</p></Card>
                <Card><p className="text-xs text-slate-500">Employés</p><p className="text-xl font-bold text-slate-800 mt-1">{summary.total_employees}</p></Card>
                <Card><p className="text-xs text-slate-500">Directions</p><p className="text-xl font-bold text-slate-800 mt-1">{summary.total_directions}</p></Card>
                <Card><p className="text-xs text-slate-500">Affectations</p><p className="text-xl font-bold text-slate-800 mt-1">{summary.total_affectations}</p></Card>
                <Card><p className="text-xs text-slate-500">Maintenances</p><p className="text-xl font-bold text-slate-800 mt-1">{summary.total_maintenances}</p></Card>
            </div>

            <div className="flex justify-end mb-5">
                <Button onClick={() => setModalOpen(true)} variant="primary">
                    <Plus className="h-4 w-4" />
                    Ajouter un document
                </Button>
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'type_document', label: 'Type', cellClassName: 'capitalize font-medium text-[#11508F]' },
                        { key: 'titre', label: 'Titre', cellClassName: 'font-medium text-slate-800' },
                        { key: 'chemin_fichier', label: 'Référence / Chemin', cellClassName: 'font-mono text-xs text-slate-500' },
                        { key: 'uploader', label: 'Ajouté par', render: (r) => r.uploader?.name || '—' },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <button type="button" onClick={() => confirmDelete(`/admin/rapports/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            ),
                        },
                    ]}
                    data={documents}
                    emptyMessage="Aucun document enregistré."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Nouveau document">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Select label="Type de document" value={form.data.type_document} onChange={(e) => form.setData('type_document', e.target.value)}>
                        <option value="affectation">Fiche d&apos;affectation</option>
                        <option value="restitution">Fiche de restitution</option>
                        <option value="transfert">Bon de transfert</option>
                        <option value="acquisition">Document d&apos;acquisition</option>
                        <option value="autre">Autre</option>
                    </Select>
                    <Input label="Titre" value={form.data.titre} onChange={(e) => form.setData('titre', e.target.value)} required />
                    <Input label="Référence / Chemin du fichier" placeholder="Ex : /docs/bon-aff-001.pdf" value={form.data.chemin_fichier} onChange={(e) => form.setData('chemin_fichier', e.target.value)} required />
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
