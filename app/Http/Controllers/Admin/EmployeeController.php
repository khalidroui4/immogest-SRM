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
use Inertia\Inertia;
use Inertia\Response;

class EmployeeController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Employee::with([
            'direction',
            'departement',
            'division',
            'service',
            'fonction',
            'province',
            'site',
        ]);

        if ($search = $request->string('search')->trim()->value()) {
            $query->where(function ($q) use ($search) {
                $q->where('matricule', 'ilike', "%{$search}%")
                    ->orWhere('nom', 'ilike', "%{$search}%")
                    ->orWhere('prenom', 'ilike', "%{$search}%");
            });
        }

        return Inertia::render('Admin/Personnel', [
            'employees' => $query->latest()->get(),
            'directions' => Direction::with('sites:id')->orderBy('nom_direction')->get(),
            'departements' => Departement::orderBy('nom_departement')->get(),
            'divisions' => Division::orderBy('nom_division')->get(),
            'services' => Service::orderBy('nom_service')->get(),
            'fonctions' => Fonction::orderBy('nom_fonction')->get(),
            'provinces' => Province::orderBy('nom_province')->get(),
            'sites' => Site::orderBy('nom_site')->get(),
            'filters' => ['search' => $search],
        ]);
    }

    public function show(Employee $employee): Response
    {
        $employee->load([
            'direction',
            'departement',
            'division',
            'service',
            'fonction',
            'province',
            'site',
        ]);

        return Inertia::render('Admin/Profil', [
            'employee' => $employee,
        ]);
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
        $data = $this->validateEmployee($request, $employee);

        $employee->update($data);

        return back()->with('success', 'Employé mis à jour.');
    }

    private function validateEmployee(Request $request, ?Employee $employee = null): array
    {
        $ignoreId = $employee ? ',' . $employee->id : '';
        $data = $request->validate([
            'matricule' => ['required', 'string', 'max:50', 'unique:employees,matricule' . $ignoreId],
            'nom_complet' => ['required', 'string', 'max:200'],
            'direction_id' => ['nullable', 'exists:directions,id'],
            'departement_id' => ['nullable', 'exists:departements,id'],
            'division_id' => ['nullable', 'exists:divisions,id'],
            'service_id' => ['nullable', 'exists:services,id'],
            'fonction_id' => ['nullable', 'exists:fonctions,id'],
            'province_id' => ['nullable', 'exists:provinces,id'],
            'site_id' => ['nullable', 'exists:sites,id'],
            'email' => ['nullable', 'email', 'unique:employees,email' . $ignoreId],
            'telephone' => ['nullable', 'string', 'max:30'],
        ]);

        $parts = preg_split('/\s+/', trim($data['nom_complet']), 2);
        $nom = $parts[0] ?? '';
        $prenom = $parts[1] ?? '';

        $duplicate = Employee::whereRaw('LOWER(nom) = ? AND LOWER(prenom) = ?', [
            mb_strtolower($nom),
            mb_strtolower($prenom),
        ])->when($employee, fn ($q) => $q->where('id', '!=', $employee->id))->exists();

        if ($duplicate) {
            throw \Illuminate\Validation\ValidationException::withMessages([
                'nom_complet' => 'Un employé avec ce nom et prénom existe déjà.',
            ]);
        }

        if (!empty($data['site_id']) && !empty($data['province_id'])) {
            $validSite = Site::where('id', $data['site_id'])
                ->where('province_id', $data['province_id'])
                ->exists();
            if (!$validSite) {
                throw \Illuminate\Validation\ValidationException::withMessages([
                    'site_id' => 'Le site sélectionné n’appartient pas à cette province.',
                ]);
            }
        }

        if (!empty($data['direction_id']) && !empty($data['site_id'])) {
            $validDirection = Direction::where('id', $data['direction_id'])
                ->whereHas('sites', fn ($q) => $q->where('sites.id', $data['site_id']))
                ->exists();
            if (!$validDirection) {
                throw \Illuminate\Validation\ValidationException::withMessages([
                    'direction_id' => 'La direction sélectionnée n’est pas associée à ce site.',
                ]);
            }
        }

        $data['nom'] = $nom;
        $data['prenom'] = $prenom;
        unset($data['nom_complet']);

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
