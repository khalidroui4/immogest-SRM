<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Departement;
use App\Models\Direction;
use App\Models\Division;
use App\Models\Employee;
use App\Models\ExEmployee;
use App\Models\Fonction;
use App\Models\Province;
use App\Models\Service;
use App\Models\Site;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class EmployeeController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = collect([
            'matricule', 'nom', 'fonction_id', 'direction_id', 'departement_id',
            'division_id', 'service_id', 'province_id', 'site_id',
        ])->mapWithKeys(fn ($key) => [$key => trim((string) $request->query($key, ''))])->all();

        $query = Employee::with([
            'direction', 'departement', 'division', 'service', 'fonction', 'province', 'site',
        ])->when($filters['matricule'] !== '', fn ($q) => $q->whereRaw('LOWER(matricule) LIKE ?', ['%'.mb_strtolower($filters['matricule']).'%']))
            ->when($filters['nom'] !== '', function ($q) use ($filters) {
                $terms = preg_split('/\\s+/', mb_strtolower(trim($filters['nom'])), -1, PREG_SPLIT_NO_EMPTY);
                foreach ($terms as $term) {
                    $needle = '%'.$term.'%';
                    $q->where(fn ($nameQuery) => $nameQuery
                        ->whereRaw('LOWER(nom) LIKE ?', [$needle])
                        ->orWhereRaw('LOWER(prenom) LIKE ?', [$needle]));
                }
            });

        foreach (['fonction_id', 'direction_id', 'departement_id', 'division_id', 'service_id', 'province_id', 'site_id'] as $key) {
            $query->when($filters[$key] !== '', fn ($q) => $q->where($key, $filters[$key]));
        }

        return Inertia::render('Admin/Personnel', [
            'employees' => $query->latest()->paginate(20)->withQueryString(),
            'directions' => Direction::with('sites:id')->orderBy('nom_direction')->get(),
            'departements' => Departement::orderBy('nom_departement')->get(),
            'divisions' => Division::orderBy('nom_division')->get(),
            'services' => Service::orderBy('nom_service')->get(),
            'fonctions' => Fonction::orderBy('nom_fonction')->get(),
            'provinces' => Province::orderBy('nom_province')->get(),
            'sites' => Site::orderBy('nom_site')->get(),
            'filters' => $filters,
        ]);
    }

    public function show(Employee $employee): Response
    {
        $employee->load(['direction', 'departement', 'division', 'service', 'fonction', 'province', 'site']);

        return Inertia::render('Admin/Profil', ['employee' => $employee]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validateEmployee($request);
        $data['statut'] = 'actif';

        Employee::create($data);

        return back()->with('success', 'Employé ajouté avec succès.');
    }

    public function update(Request $request, Employee $employee): RedirectResponse
    {
        $employee->update($this->validateEmployee($request, $employee));

        return back()->with('success', 'Employé mis à jour.');
    }

    private function validateEmployee(Request $request, ?Employee $employee = null): array
    {
        $data = $request->validate([
            'matricule' => ['required', 'string', 'max:50', Rule::unique('employees', 'matricule')->ignore($employee?->id)],
            'nom' => ['required', 'string', 'max:100'],
            'prenom' => ['required', 'string', 'max:100'],
            'direction_id' => ['nullable', 'integer', 'exists:directions,id'],
            'departement_id' => ['nullable', 'integer', 'exists:departements,id'],
            'division_id' => ['nullable', 'integer', 'exists:divisions,id'],
            'service_id' => ['nullable', 'integer', 'exists:services,id'],
            'fonction_id' => ['nullable', 'integer', 'exists:fonctions,id'],
            'province_id' => ['nullable', 'integer', 'exists:provinces,id'],
            'site_id' => ['nullable', 'integer', 'exists:sites,id'],
            'email' => ['nullable', 'email', 'max:255', Rule::unique('employees', 'email')->ignore($employee?->id)],
            'telephone' => ['nullable', 'string', 'max:30'],
        ], [
            'matricule.unique' => 'Ce matricule est déjà utilisé.',
            'nom.required' => 'Le nom est obligatoire.',
            'prenom.required' => 'Le prénom est obligatoire.',
            '*.exists' => 'La valeur sélectionnée est invalide.',
        ]);

        foreach (['direction_id', 'departement_id', 'division_id', 'service_id', 'fonction_id', 'province_id', 'site_id', 'email', 'telephone'] as $optionalField) {
            $data[$optionalField] ??= null;
        }

        $duplicateName = Employee::query()
            ->whereRaw('LOWER(nom) = ?', [mb_strtolower(trim($data['nom']))])
            ->whereRaw('LOWER(prenom) = ?', [mb_strtolower(trim($data['prenom']))])
            ->when($employee, fn ($q) => $q->where('id', '!=', $employee->id))
            ->exists();

        if ($duplicateName) {
            throw ValidationException::withMessages(['nom' => 'Un employé portant ce nom et ce prénom existe déjà.']);
        }

        if ($data['site_id'] && (!$data['province_id'] || !Site::whereKey($data['site_id'])->where('province_id', $data['province_id'])->exists())) {
            throw ValidationException::withMessages(['site_id' => 'Le site sélectionné doit appartenir à la province choisie.']);
        }

        if ($data['direction_id'] && (!$data['site_id'] || !Direction::whereKey($data['direction_id'])
            ->whereHas('sites', fn ($q) => $q->whereKey($data['site_id']))->exists())) {
            throw ValidationException::withMessages(['direction_id' => 'La direction sélectionnée doit être associée au site choisi.']);
        }

        if ($data['departement_id'] && (!$data['direction_id'] || !Departement::whereKey($data['departement_id'])->where('direction_id', $data['direction_id'])->exists())) {
            throw ValidationException::withMessages(['departement_id' => 'Le département sélectionné doit appartenir à la direction choisie.']);
        }

        if ($data['division_id'] && (!$data['departement_id'] || !Division::whereKey($data['division_id'])->where('departement_id', $data['departement_id'])->exists())) {
            throw ValidationException::withMessages(['division_id' => 'La division sélectionnée doit appartenir au département choisi.']);
        }

        if ($data['service_id'] && (!$data['division_id'] || !Service::whereKey($data['service_id'])->where('division_id', $data['division_id'])->exists())) {
            throw ValidationException::withMessages(['service_id' => 'Le service sélectionné doit appartenir à la division choisie.']);
        }

        foreach (['nom', 'prenom'] as $key) {
            $data[$key] = trim($data[$key]);
        }

        return $data;
    }

    public function toggleStatut(Employee $employee): RedirectResponse
    {
        $newStatut = $employee->statut === 'actif' ? 'inactif' : 'actif';
        $employee->update(['statut' => $newStatut]);

        return back()->with('success', "Statut de l'employé mis à jour ({$newStatut}).");
    }

    public function destroy(Employee $employee): RedirectResponse
    {
        if ($employee->affectations()->exists()) {
            return back()->with('error', 'Cet employé possède des affectations. Annulez ou clôturez-les avant de l’archiver.');
        }

        $employee->load(['direction', 'departement', 'division', 'service', 'fonction', 'province', 'site']);
        ExEmployee::create([
            'matricule' => $employee->matricule,
            'nom' => $employee->nom,
            'prenom' => $employee->prenom,
            'direction' => $employee->direction?->nom_direction,
            'departement' => $employee->departement?->nom_departement,
            'division' => $employee->division?->nom_division,
            'service' => $employee->service?->nom_service,
            'fonction' => $employee->fonction?->nom_fonction,
            'province' => $employee->province?->nom_province,
            'site' => $employee->site?->nom_site,
            'email' => $employee->email,
            'telephone' => $employee->telephone,
            'statut' => $employee->statut,
            'archived_at' => now(),
        ]);
        $employee->delete();

        return back()->with('success', 'Employé archivé dans les ex-employés et supprimé.');
    }
}
