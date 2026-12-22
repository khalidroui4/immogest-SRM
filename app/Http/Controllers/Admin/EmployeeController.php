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
        $data = $request->validate([
            'matricule' => ['required', 'string', 'max:50', 'unique:employees,matricule'],
            'nom' => ['required', 'string', 'max:100'],
            'prenom' => ['required', 'string', 'max:100'],
            'direction_id' => ['nullable', 'exists:directions,id'],
            'fonction_id' => ['nullable', 'exists:fonctions,id'],
            'site_id' => ['nullable', 'exists:sites,id'],
            'email' => ['nullable', 'email', 'unique:employees,email'],
            'telephone' => ['nullable', 'string', 'max:30'],
            'statut' => ['required', 'in:actif,inactif'],
        ]);

        Employee::create($data);

        return back()->with('success', 'Employé ajouté avec succès.');
    }

    public function update(Request $request, Employee $employee): RedirectResponse
    {
        $data = $request->validate([
            'matricule' => ['required', 'string', 'max:50', 'unique:employees,matricule,'.$employee->id],
            'nom' => ['required', 'string', 'max:100'],
            'prenom' => ['required', 'string', 'max:100'],
            'direction_id' => ['nullable', 'exists:directions,id'],
            'fonction_id' => ['nullable', 'exists:fonctions,id'],
            'site_id' => ['nullable', 'exists:sites,id'],
            'email' => ['nullable', 'email', 'unique:employees,email,'.$employee->id],
            'telephone' => ['nullable', 'string', 'max:30'],
            'statut' => ['required', 'in:actif,inactif'],
        ]);

        $employee->update($data);

        return back()->with('success', 'Employé mis à jour.');
    }

    public function destroy(Employee $employee): RedirectResponse
    {
        $employee->delete();

        return back()->with('success', 'Employé supprimé.');
    }
}
