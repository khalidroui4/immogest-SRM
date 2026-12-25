<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Utilisateurs', [
            'users' => User::with(['roles', 'employee'])->latest()->get(),
            'roles' => Role::orderBy('name')->get(),
            'employees' => Employee::orderBy('nom_complet')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'matricule' => ['required', 'string', 'max:50', 'unique:users,matricule'],
            'nom' => ['required', 'string', 'max:100'],
            'prenom' => ['nullable', 'string', 'max:100'],
            'email' => ['required', 'email', 'unique:users,email'],
            'role_id' => ['required', 'exists:roles,id'],
            'employee_id' => ['nullable', 'exists:employees,id'],
            'statut' => ['required', 'in:actif,inactif'],
        ]);

        $role = Role::find($data['role_id']);

        $user = User::create([
            'matricule' => $data['matricule'],
            'name' => trim($data['nom'].' '.($data['prenom'] ?? '')),
            'nom' => $data['nom'],
            'prenom' => $data['prenom'] ?? null,
            'email' => $data['email'],
            'role' => $role?->name ?? 'Utilisateur',
            'employee_id' => $data['employee_id'] ?? null,
            'statut' => $data['statut'],
            'password' => bcrypt($data['matricule']),
        ]);

        $user->roles()->sync([$data['role_id']]);

        return back()->with('success', 'Compte utilisateur créé avec succès.');
    }

    public function destroy(User $user): RedirectResponse
    {
        if ($user->matricule === '29042005') {
            return back()->with('error', 'Impossible de supprimer le compte Super Admin principal.');
        }
        $user->delete();

        return back()->with('success', 'Utilisateur supprimé.');
    }
}
