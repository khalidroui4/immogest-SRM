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

export default function Mouvements({ mouvements, immobilisations, employees, sites }) {
    const { flash } = usePage().props;
    const [modalOpen, setModalOpen] = useState(false);

    const form = useForm({
        immobilisation_id: '',
        type_mouvement: 'transfert',
        from_employee_id: '',
        to_employee_id: '',
        from_site_id: '',
        to_site_id: '',
        date_mouvement: new Date().toISOString().slice(0, 10),
        observations: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        form.post('/admin/mouvements', {
            onSuccess: () => { form.reset(); setModalOpen(false); },
        });
    };

    return (
        <AdminLayout title="Gestion des mouvements" breadcrumb="SRM Patrimoine / Mouvements">
            <Head title="Gestion des mouvements" />

            {flash?.success && (
                <div className="mb-4 rounded-lg bg-[#57B24A]/10 border border-[#57B24A]/30 px-4 py-3 text-sm text-[#3d8a32]">
                    {flash.success}
                </div>
            )}

            <div className="flex justify-end mb-5">
                <Button onClick={() => setModalOpen(true)} variant="primary">
                    <Plus className="h-4 w-4" />
                    Nouveau mouvement
                </Button>
            </div>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'immobilisation', label: 'Immobilisation', render: (r) => <span className="font-mono text-xs font-semibold text-[#11508F]">{r.immobilisation?.numero_inventaire}</span> },
                        { key: 'type_mouvement', label: 'Type', render: (r) => <StatusBadge status={r.type_mouvement === 'restitution' ? 'restitue' : 'transfere'} label={r.type_mouvement} /> },
                        { key: 'from', label: 'Origine', render: (r) => r.from_employee ? `${r.from_employee.nom} ${r.from_employee.prenom}` : (r.from_site?.nom_site || '—') },
                        { key: 'to', label: 'Destination', render: (r) => r.to_employee ? `${r.to_employee.nom} ${r.to_employee.prenom}` : (r.to_site?.nom_site || '—') },
                        { key: 'date_mouvement', label: 'Date', render: (r) => r.date_mouvement?.slice(0, 10) },
                        {
                            key: 'actions',
                            label: 'Actions',
                            render: (row) => (
                                <button type="button" onClick={() => confirmDelete(`/admin/mouvements/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600 cursor-pointer">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            ),
                        },
                    ]}
                    data={mouvements}
                    emptyMessage="Aucun mouvement enregistré."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Enregistrer un mouvement">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Select label="Immobilisation" value={form.data.immobilisation_id} onChange={(e) => form.setData('immobilisation_id', e.target.value)} required>
                        <option value="">Sélectionner une immobilisation</option>
                        {immobilisations.map((a) => <option key={a.id} value={a.id}>{a.numero_inventaire} — {a.materiel?.designation}</option>)}
                    </Select>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select label="Type de mouvement" value={form.data.type_mouvement} onChange={(e) => form.setData('type_mouvement', e.target.value)}>
                            <option value="transfert">Transfert</option>
                            <option value="restitution">Restitution</option>
                            <option value="changement_site">Changement de site</option>
                            <option value="changement_direction">Changement de direction</option>
                        </Select>
                        <Input label="Date" type="date" value={form.data.date_mouvement} onChange={(e) => form.setData('date_mouvement', e.target.value)} required />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select label="Employé source" value={form.data.from_employee_id} onChange={(e) => form.setData('from_employee_id', e.target.value)}>
                            <option value="">Aucun</option>
                            {employees.map((e) => <option key={e.id} value={e.id}>{e.nom} {e.prenom}</option>)}
                        </Select>
                        <Select label="Employé destination" value={form.data.to_employee_id} onChange={(e) => form.setData('to_employee_id', e.target.value)}>
                            <option value="">Aucun</option>
                            {employees.map((e) => <option key={e.id} value={e.id}>{e.nom} {e.prenom}</option>)}
                        </Select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select label="Site source" value={form.data.from_site_id} onChange={(e) => form.setData('from_site_id', e.target.value)}>
                            <option value="">Aucun</option>
                            {sites.map((s) => <option key={s.id} value={s.id}>{s.nom_site}</option>)}
                        </Select>
                        <Select label="Site destination" value={form.data.to_site_id} onChange={(e) => form.setData('to_site_id', e.target.value)}>
                            <option value="">Aucun</option>
                            {sites.map((s) => <option key={s.id} value={s.id}>{s.nom_site}</option>)}
                        </Select>
                    </div>
                    <Input label="Observations" value={form.data.observations} onChange={(e) => form.setData('observations', e.target.value)} />
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
