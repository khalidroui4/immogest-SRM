<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Inventaire;
use App\Models\Site;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class InventaireController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Inventaire', [
            'inventaires' => Inventaire::with(['site', 'responsable'])->withCount('details')->latest()->get(),
            'sites' => Site::orderBy('nom_site')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'reference_inventaire' => ['required', 'string', 'max:100', 'unique:inventaires,reference_inventaire'],
            'titre' => ['required', 'string', 'max:255'],
            'date_debut' => ['required', 'date'],
            'date_fin' => ['nullable', 'date'],
            'site_id' => ['nullable', 'exists:sites,id'],
            'statut' => ['required', 'in:en_cours,termine'],
            'observations' => ['nullable', 'string'],
        ]);

        $data['responsable_id'] = Auth::id();
        Inventaire::create($data);

        return back()->with('success', 'Campagne d\'inventaire créée.');
    }

    public function destroy(Inventaire $inventaire): RedirectResponse
    {
        $inventaire->delete();

        return back()->with('success', 'Campagne d\'inventaire supprimée.');
    }
}
