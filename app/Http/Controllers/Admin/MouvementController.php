<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\Immobilisation;
use App\Models\Mouvement;
use App\Models\Site;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class MouvementController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Mouvements', [
            'mouvements' => Mouvement::with(['immobilisation.materiel', 'fromEmployee', 'toEmployee', 'fromSite', 'toSite'])
                ->latest()
                ->get(),
            'immobilisations' => Immobilisation::with('materiel')->orderBy('numero_inventaire')->get(),
            'employees' => Employee::where('statut', 'actif')->orderBy('nom_complet')->get(),
            'sites' => Site::orderBy('nom_site')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'immobilisation_id' => ['required', 'exists:immobilisations,id'],
            'type_mouvement' => ['required', 'in:transfert,restitution,changement_site,changement_direction'],
            'from_employee_id' => ['nullable', 'exists:employees,id'],
            'to_employee_id' => ['nullable', 'exists:employees,id'],
            'from_site_id' => ['nullable', 'exists:sites,id'],
            'to_site_id' => ['nullable', 'exists:sites,id'],
            'date_mouvement' => ['required', 'date'],
            'observations' => ['nullable', 'string'],
        ]);

        $data['created_by'] = Auth::id();
        Mouvement::create($data);

        $asset = Immobilisation::find($data['immobilisation_id']);
        if ($asset) {
            if ($data['type_mouvement'] === 'restitution') {
                $asset->update(['statut' => 'en_stock']);
            } elseif (! empty($data['to_site_id'])) {
                $asset->update(['site_id' => $data['to_site_id']]);
            }
        }

        return back()->with('success', 'Mouvement enregistré avec succès.');
    }

    public function destroy(Mouvement $mouvement): RedirectResponse
    {
        $mouvement->delete();

        return back()->with('success', 'Mouvement supprimé.');
    }
}
