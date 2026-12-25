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

export default function Personnel({
    employees,
    directions = [],
    departements = [],
    divisions = [],
    services = [],
    fonctions = [],
    provinces = [],
    sites = [],
}) {
    const { flash } = usePage().props;
    const [matriculeFilter, setMatriculeFilter] = useState('');
    const [nomFilter, setNomFilter] = useState('');
    const [directionFilter, setDirectionFilter] = useState('');
    const [fonctionFilter, setFonctionFilter] = useState('');
    const [siteFilter, setSiteFilter] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const filteredEmployees = useMemo(() => {
        const matQ = matriculeFilter.trim().toLowerCase();
        const nomQ = nomFilter.trim().toLowerCase();
        return employees.filter((e) => {
            if (matQ && !(e.matricule || '').toLowerCase().includes(matQ)) return false;
            const fullName = `${e.nom || ''} ${e.prenom || ''}`.toLowerCase();
            if (nomQ && !fullName.includes(nomQ)) return false;
            if (directionFilter && String(e.direction_id) !== directionFilter) return false;
            if (fonctionFilter && String(e.fonction_id) !== fonctionFilter) return false;
            if (siteFilter && String(e.site_id) !== siteFilter) return false;
            return true;
        });
    }, [employees, matriculeFilter, nomFilter, directionFilter, fonctionFilter, siteFilter]);

    const activeFilterCount = [matriculeFilter, nomFilter, directionFilter, fonctionFilter, siteFilter].filter(Boolean).length;
    const resetFilters = () => {
        setMatriculeFilter('');
        setNomFilter('');
        setDirectionFilter('');
        setFonctionFilter('');
        setSiteFilter('');
    };

    const form = useForm({
        matricule: '',
        nom_complet: '',
        direction_id: '',
        departement_id: '',
        division_id: '',
        service_id: '',
        fonction_id: '',
        province_id: '',
        site_id: '',
        email: '',
        telephone: '',
        statut: 'actif',
    });

    const availableDepartements = useMemo(() => {
        if (!form.data.direction_id) return [];
        return departements.filter((d) => String(d.direction_id) === String(form.data.direction_id));
    }, [departements, form.data.direction_id]);

    const availableDivisions = useMemo(() => {
        if (!form.data.departement_id) return [];
        return divisions.filter((d) => String(d.departement_id) === String(form.data.departement_id));
    }, [divisions, form.data.departement_id]);

    const availableServices = useMemo(() => {
        if (!form.data.division_id) return [];
        return services.filter((s) => String(s.division_id) === String(form.data.division_id));
    }, [services, form.data.division_id]);

    const availableSites = useMemo(() => {
        if (!form.data.province_id) return [];
        return sites.filter((s) => String(s.province_id) === String(form.data.province_id));
    }, [sites, form.data.province_id]);

    const availableDirections = useMemo(() => {
        if (!form.data.site_id) return [];
        return directions.filter((d) =>
            d.sites?.some((s) => String(s.id) === String(form.data.site_id))
        );
    }, [directions, form.data.site_id]);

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
            nom_complet: `${emp.nom || ''} ${emp.prenom || ''}`.trim(),
            direction_id: emp.direction_id || '',
            departement_id: emp.departement_id || '',
            division_id: emp.division_id || '',
            service_id: emp.service_id || '',
            fonction_id: emp.fonction_id || '',
            province_id: emp.province_id || emp.site?.province_id || '',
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

            <FilterPanel activeCount={activeFilterCount} onReset={resetFilters}>
                <Input label="Matricule" placeholder="Ex : SRM-1001..." value={matriculeFilter} onChange={(e) => setMatriculeFilter(e.target.value)} required={false} />
                <Input label="Nom / Prénom" placeholder="Rechercher..." value={nomFilter} onChange={(e) => setNomFilter(e.target.value)} required={false} />
                <Select label="Direction" value={directionFilter} onChange={(e) => setDirectionFilter(e.target.value)} required={false}>
                    <option value="">Toutes les directions</option>
                    {directions.map((d) => <option key={d.id} value={d.id}>{d.nom_direction}</option>)}
                </Select>
                <Select label="Fonction" value={fonctionFilter} onChange={(e) => setFonctionFilter(e.target.value)} required={false}>
                    <option value="">Toutes les fonctions</option>
                    {fonctions.map((f) => <option key={f.id} value={f.id}>{f.nom_fonction}</option>)}
                </Select>
                <Select label="Site" value={siteFilter} onChange={(e) => setSiteFilter(e.target.value)} required={false}>
                    <option value="">Tous les sites</option>
                    {sites.map((s) => <option key={s.id} value={s.id}>{s.nom_site}</option>)}
                </Select>
            </FilterPanel>

            <Card bodyClassName="p-0">
                <DataTable
                    columns={[
                        { key: 'nom_complet', label: 'Nom et prénom', render: (r) => `${r.nom || ''} ${r.prenom || ''}`.trim() || '—', cellClassName: 'font-semibold text-slate-800' },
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
                    data={filteredEmployees}
                    emptyMessage="Aucun employé enregistré."
                />
            </Card>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Modifier l\'employé' : 'Nouvel employé'}>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input label="Matricule" value={form.data.matricule} onChange={(e) => form.setData('matricule', e.target.value)} error={form.errors.matricule} required />
                        <Input label="Nom et prénom" value={form.data.nom_complet} onChange={(e) => form.setData('nom_complet', e.target.value)} error={form.errors.nom_complet} required />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select
                            label="Province"
                            value={form.data.province_id}
                            onChange={(e) => form.setData((prev) => ({
                                ...prev,
                                province_id: e.target.value,
                                site_id: '',
                                direction_id: '',
                                departement_id: '',
                                division_id: '',
                                service_id: '',
                            }))}
                        >
                            <option value="">Sélectionner une province</option>
                            {provinces.map((p) => <option key={p.id} value={p.id}>{p.nom_province}</option>)}
                        </Select>
                        <Select
                            label="Site"
                            value={form.data.site_id}
                            onChange={(e) => form.setData((prev) => ({
                                ...prev,
                                site_id: e.target.value,
                                direction_id: '',
                                departement_id: '',
                                division_id: '',
                                service_id: '',
                            }))}
                            disabled={!form.data.province_id}
                        >
                            <option value="">
                                {form.data.province_id ? 'Sélectionner un site' : "Choisissez d'abord une province"}
                            </option>
                            {availableSites.map((s) => <option key={s.id} value={s.id}>{s.nom_site}</option>)}
                        </Select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select
                            label="Direction"
                            value={form.data.direction_id}
                            onChange={(e) => form.setData((prev) => ({
                                ...prev,
                                direction_id: e.target.value,
                                departement_id: '',
                                division_id: '',
                                service_id: '',
                            }))}
                            disabled={!form.data.site_id}
                        >
                            <option value="">
                                {form.data.site_id ? 'Sélectionner une direction' : "Choisissez d'abord un site"}
                            </option>
                            {availableDirections.map((d) => <option key={d.id} value={d.id}>{d.nom_direction}</option>)}
                        </Select>
                        <Select
                            label="Département"
                            value={form.data.departement_id}
                            onChange={(e) => form.setData('departement_id', e.target.value)}
                        >
                            <option value="">Sélectionner un département</option>
                            {departements.map((d) => <option key={d.id} value={d.id}>{d.nom_departement}</option>)}
                        </Select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select
                            label="Division"
                            value={form.data.division_id}
                            onChange={(e) => form.setData('division_id', e.target.value)}
                        >
                            <option value="">Sélectionner une division</option>
                            {divisions.map((d) => <option key={d.id} value={d.id}>{d.nom_division}</option>)}
                        </Select>
                        <Select
                            label="Service"
                            value={form.data.service_id}
                            onChange={(e) => form.setData('service_id', e.target.value)}
                        >
                            <option value="">Sélectionner un service</option>
                            {services.map((s) => <option key={s.id} value={s.id}>{s.nom_service}</option>)}
                        </Select>
                    </div>
                    <Select label="Fonction" value={form.data.fonction_id} onChange={(e) => form.setData('fonction_id', e.target.value)}>
                        <option value="">Sélectionner une fonction</option>
                        {fonctions.map((f) => <option key={f.id} value={f.id}>{f.nom_fonction}</option>)}
                    </Select>
                    <div className="flex justify-end gap-2 pt-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Annuler</Button>
                        <Button type="submit" loading={form.processing}>Enregistrer</Button>
                    </div>
                </form>
            </Modal>
        </AdminLayout>
    );
}
