import React, { useMemo, useState } from 'react';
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
import FilterPanel from '@/Components/UI/FilterPanel';

const EMPTY_FILTERS = {
    matricule: '', nom: '', fonction_id: '', direction_id: '', departement_id: '',
    division_id: '', service_id: '', province_id: '', site_id: '',
};

export default function Personnel({ employees, directions = [], departements = [], divisions = [], services = [], fonctions = [], provinces = [], sites = [], filters = EMPTY_FILTERS }) {
    const { flash } = usePage().props;
    const [filterValues, setFilterValues] = useState({ ...EMPTY_FILTERS, ...filters });
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const form = useForm({ matricule: '', nom: '', prenom: '', direction_id: '', departement_id: '', division_id: '', service_id: '', fonction_id: '', province_id: '', site_id: '', email: '', telephone: '' });

    const availableSites = useMemo(() => sites.filter((site) => String(site.province_id) === String(form.data.province_id)), [sites, form.data.province_id]);
    const availableDirections = useMemo(() => directions.filter((direction) => direction.sites?.some((site) => String(site.id) === String(form.data.site_id))), [directions, form.data.site_id]);
    const availableDepartements = useMemo(() => departements.filter((item) => String(item.direction_id) === String(form.data.direction_id)), [departements, form.data.direction_id]);
    const availableDivisions = useMemo(() => divisions.filter((item) => String(item.departement_id) === String(form.data.departement_id)), [divisions, form.data.departement_id]);
    const availableServices = useMemo(() => services.filter((item) => String(item.division_id) === String(form.data.division_id)), [services, form.data.division_id]);

    const updateFilter = (key, value) => setFilterValues((current) => ({ ...current, [key]: value }));
    const submitFilters = (event) => {
        event.preventDefault();
        const values = Object.fromEntries(Object.entries(filterValues).filter(([, value]) => value !== ''));
        router.get('/admin/personnel', values, { preserveState: true, preserveScroll: true, replace: true });
    };
    const resetFilters = () => {
        setFilterValues({ ...EMPTY_FILTERS });
        router.get('/admin/personnel', {}, { preserveState: true, preserveScroll: true, replace: true });
    };

    const openCreate = () => {
        setEditing(null);
        form.reset();
        form.clearErrors();
        setModalOpen(true);
    };
    const openEdit = (employee) => {
        setEditing(employee);
        form.clearErrors();
        form.setData({
            matricule: employee.matricule || '', nom: employee.nom || '', prenom: employee.prenom || '',
            direction_id: employee.direction_id || '', departement_id: employee.departement_id || '',
            division_id: employee.division_id || '', service_id: employee.service_id || '',
            fonction_id: employee.fonction_id || '', province_id: employee.province_id || employee.site?.province_id || '',
            site_id: employee.site_id || '', email: employee.email || '', telephone: employee.telephone || '',
        });
        setModalOpen(true);
    };
    const handleSubmit = (event) => {
        event.preventDefault();
        const options = { onSuccess: () => setModalOpen(false) };
        if (editing) form.put(`/admin/personnel/${editing.id}`, options);
        else form.post('/admin/personnel', options);
    };
    const setParent = (key, value, childKeys) => form.setData((current) => ({ ...current, [key]: value, ...Object.fromEntries(childKeys.map((child) => [child, ''])) }));
    const filterCount = Object.values(filterValues).filter(Boolean).length;

    return (
        <AdminLayout title="Gestion du personnel" breadcrumb="SRM Patrimoine / Personnel">
            <Head title="Gestion du personnel" />
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div><h1 className="text-xl font-bold text-[#11508F]">Gestion du personnel</h1><p className="text-sm text-slate-500">Liste des employés SRM Souss-Massa</p></div>
                <Button onClick={openCreate} variant="primary"><Plus className="h-4 w-4" />Nouvel employé</Button>
            </div>
            {flash?.success && <div className="mb-4 rounded-lg border border-[#57B24A]/30 bg-[#57B24A]/10 px-4 py-3 text-sm text-[#3d8a32]">{flash.success}</div>}
            {flash?.error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{flash.error}</div>}

            <form onSubmit={submitFilters}>
                <FilterPanel activeCount={filterCount} onReset={resetFilters}>
                    <Input label="Matricule" value={filterValues.matricule} onChange={(e) => updateFilter('matricule', e.target.value)} required={false} />
                    <Input label="Nom / Prénom" value={filterValues.nom} onChange={(e) => updateFilter('nom', e.target.value)} required={false} />
                    <Select label="Fonction" value={filterValues.fonction_id} onChange={(e) => updateFilter('fonction_id', e.target.value)} required={false}><option value="">Toutes les fonctions</option>{fonctions.map((item) => <option key={item.id} value={item.id}>{item.nom_fonction}</option>)}</Select>
                    <Select label="Direction" value={filterValues.direction_id} onChange={(e) => updateFilter('direction_id', e.target.value)} required={false}><option value="">Toutes les directions</option>{directions.map((item) => <option key={item.id} value={item.id}>{item.nom_direction}</option>)}</Select>
                    <Select label="Département" value={filterValues.departement_id} onChange={(e) => updateFilter('departement_id', e.target.value)} required={false}><option value="">Tous les départements</option>{departements.map((item) => <option key={item.id} value={item.id}>{item.nom_departement}</option>)}</Select>
                    <Select label="Division" value={filterValues.division_id} onChange={(e) => updateFilter('division_id', e.target.value)} required={false}><option value="">Toutes les divisions</option>{divisions.map((item) => <option key={item.id} value={item.id}>{item.nom_division}</option>)}</Select>
                    <Select label="Service" value={filterValues.service_id} onChange={(e) => updateFilter('service_id', e.target.value)} required={false}><option value="">Tous les services</option>{services.map((item) => <option key={item.id} value={item.id}>{item.nom_service}</option>)}</Select>
                    <Select label="Province" value={filterValues.province_id} onChange={(e) => updateFilter('province_id', e.target.value)} required={false}><option value="">Toutes les provinces</option>{provinces.map((item) => <option key={item.id} value={item.id}>{item.nom_province}</option>)}</Select>
                    <Select label="Site" value={filterValues.site_id} onChange={(e) => updateFilter('site_id', e.target.value)} required={false}><option value="">Tous les sites</option>{sites.map((item) => <option key={item.id} value={item.id}>{item.nom_site}</option>)}</Select>
                    <div className="flex items-end"><Button type="submit" variant="secondary">Filtrer</Button></div>
                </FilterPanel>
            </form>

            <Card bodyClassName="p-0">
                <DataTable columns={[
                    { key: 'nom_complet', label: 'Nom et prénom', render: (row) => `${row.nom || ''} ${row.prenom || ''}`.trim() || '—', cellClassName: 'font-semibold text-slate-800' },
                    { key: 'fonction', label: 'Fonction', render: (row) => row.fonction?.nom_fonction || '—' },
                    { key: 'matricule', label: 'Matricule', cellClassName: 'font-mono text-xs font-semibold text-[#11508F]' },
                    { key: 'direction', label: 'Direction', render: (row) => row.direction?.nom_direction || '—' },
                    { key: 'departement', label: 'Département', render: (row) => row.departement?.nom_departement || '—' },
                    { key: 'division', label: 'Division', render: (row) => row.division?.nom_division || '—' },
                    { key: 'service', label: 'Service', render: (row) => row.service?.nom_service || '—' },
                    { key: 'province', label: 'Province', render: (row) => row.province?.nom_province || '—' },
                    { key: 'site', label: 'Site', render: (row) => row.site?.nom_site || '—' },
                    { key: 'actions', label: 'Actions', render: (row) => <div className="flex items-center gap-1.5">
                        <Link href={`/admin/personnel/${row.id}`} className="p-1.5 text-slate-500 hover:text-[#57B24A]" title="Voir le profil"><Eye className="h-4 w-4" /></Link>
                        <button type="button" onClick={() => openEdit(row)} className="p-1.5 text-slate-500 hover:text-[#11508F]" title="Modifier"><Pencil className="h-4 w-4" /></button>
                        <button type="button" onClick={() => confirmDelete(`/admin/personnel/${row.id}`)} className="p-1.5 text-slate-500 hover:text-red-600" title="Archiver"><Trash2 className="h-4 w-4" /></button>
                    </div> },
                ]} data={employees.data || []} pageSize={1000} emptyMessage="Aucun employé correspondant aux filtres." />
                {employees.total > 0 && <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-600">
                    <span>Affichage {employees.from}–{employees.to} sur {employees.total}</span>
                    <div className="flex items-center gap-2">
                        {employees.prev_page_url && <Link href={employees.prev_page_url} preserveState preserveScroll className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50">Précédent</Link>}
                        <span className="px-2 font-medium">Page {employees.current_page} / {employees.last_page}</span>
                        {employees.next_page_url && <Link href={employees.next_page_url} preserveState preserveScroll className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50">Suivant</Link>}
                    </div>
                </div>}
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Modifier l’employé' : 'Nouvel employé'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <Input label="Matricule" value={form.data.matricule} onChange={(e) => form.setData('matricule', e.target.value)} error={form.errors.matricule} required />
                        <Input label="Nom" value={form.data.nom} onChange={(e) => form.setData('nom', e.target.value)} error={form.errors.nom} required />
                        <Input label="Prénom" value={form.data.prenom} onChange={(e) => form.setData('prenom', e.target.value)} error={form.errors.prenom} required />
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Select label="Province" value={form.data.province_id} onChange={(e) => setParent('province_id', e.target.value, ['site_id', 'direction_id', 'departement_id', 'division_id', 'service_id'])} error={form.errors.province_id} required={false}>
                            <option value="">Sélectionner une province</option>{provinces.map((item) => <option key={item.id} value={item.id}>{item.nom_province}</option>)}
                        </Select>
                        <Select label="Site" value={form.data.site_id} onChange={(e) => setParent('site_id', e.target.value, ['direction_id', 'departement_id', 'division_id', 'service_id'])} error={form.errors.site_id} disabled={!form.data.province_id} required={false}>
                            <option value="">{form.data.province_id ? 'Sélectionner un site' : 'Choisissez d’abord une province'}</option>{availableSites.map((item) => <option key={item.id} value={item.id}>{item.nom_site}</option>)}
                        </Select>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Select label="Direction" value={form.data.direction_id} onChange={(e) => setParent('direction_id', e.target.value, ['departement_id', 'division_id', 'service_id'])} error={form.errors.direction_id} disabled={!form.data.site_id} required={false}>
                            <option value="">{form.data.site_id ? 'Sélectionner une direction' : 'Choisissez d’abord un site'}</option>{availableDirections.map((item) => <option key={item.id} value={item.id}>{item.nom_direction}</option>)}
                        </Select>
                        <Select label="Département" value={form.data.departement_id} onChange={(e) => setParent('departement_id', e.target.value, ['division_id', 'service_id'])} error={form.errors.departement_id} disabled={!form.data.direction_id} required={false}>
                            <option value="">{form.data.direction_id ? 'Sélectionner un département' : 'Choisissez d’abord une direction'}</option>{availableDepartements.map((item) => <option key={item.id} value={item.id}>{item.nom_departement}</option>)}
                        </Select>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Select label="Division" value={form.data.division_id} onChange={(e) => setParent('division_id', e.target.value, ['service_id'])} error={form.errors.division_id} disabled={!form.data.departement_id} required={false}>
                            <option value="">{form.data.departement_id ? 'Sélectionner une division' : 'Choisissez d’abord un département'}</option>{availableDivisions.map((item) => <option key={item.id} value={item.id}>{item.nom_division}</option>)}
                        </Select>
                        <Select label="Service" value={form.data.service_id} onChange={(e) => form.setData('service_id', e.target.value)} error={form.errors.service_id} disabled={!form.data.division_id} required={false}>
                            <option value="">{form.data.division_id ? 'Sélectionner un service' : 'Choisissez d’abord une division'}</option>{availableServices.map((item) => <option key={item.id} value={item.id}>{item.nom_service}</option>)}
                        </Select>
                    </div>
                    <Select label="Fonction" value={form.data.fonction_id} onChange={(e) => form.setData('fonction_id', e.target.value)} error={form.errors.fonction_id} required={false}>
                        <option value="">Sélectionner une fonction</option>{fonctions.map((item) => <option key={item.id} value={item.id}>{item.nom_fonction}</option>)}
                    </Select>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Input label="Adresse e-mail" type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} error={form.errors.email} required={false} />
                        <Input label="Téléphone" value={form.data.telephone} onChange={(e) => form.setData('telephone', e.target.value)} error={form.errors.telephone} required={false} />
                    </div>
                    <div className="flex justify-end gap-2 pt-2"><Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button><Button type="submit" loading={form.processing}>Enregistrer</Button></div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
