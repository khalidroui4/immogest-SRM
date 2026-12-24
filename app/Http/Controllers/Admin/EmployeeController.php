<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Direction;
use App\Models\Employee;
use App\Models\Fonction;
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
            'directions' => Direction::orderBy('nom_direction')->get(),
            'fonctions' => Fonction::orderBy('nom_fonction')->get(),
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
            'fonction_id' => ['nullable', 'exists:fonctions,id'],
            'site_id' => ['nullable', 'exists:sites,id'],
            'email' => ['nullable', 'email', 'unique:employees,email' . $ignoreId],
            'telephone' => ['nullable', 'string', 'max:30'],
            'statut' => ['required', 'in:actif,inactif'],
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

        $data['nom'] = $nom;
        $data['prenom'] = $prenom;
        unset($data['nom_complet']);

        return $data;
    }

    public function destroy(Employee $employee): RedirectResponse
    {
        $employee->delete();

        return back()->with('success', 'Employé supprimé.');
    }
}
