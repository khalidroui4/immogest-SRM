<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Immobilisation;
use App\Models\Materiel;
use App\Models\Site;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ImmobilisationController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Immobilisation::query()
            ->with(['materiel.family', 'materiel.marque', 'materiel.modele', 'site.province']);

        if ($search = $request->string('search')->trim()->value()) {
            $query->where(function ($q) use ($search) {
                $q->where('numero_inventaire', 'ilike', "%{$search}%")
                    ->orWhere('numero_serie', 'ilike', "%{$search}%");
            });
        }

        return Inertia::render('Admin/Immobilisations', [
            'immobilisations' => $query->latest()->get(),
            'materiels' => Materiel::with(['family', 'marque'])->orderBy('designation')->get(),
            'sites' => Site::orderBy('nom_site')->get(),
            'filters' => ['search' => $search],
        ]);
    }

    public function show(Immobilisation $immobilisation): Response
    {
        $immobilisation->load(['materiel.family', 'materiel.marque', 'materiel.modele', 'site.province']);

        return Inertia::render('Admin/ImmobilisationShow', [
            'immobilisation' => $immobilisation,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'materiel_id' => ['required', 'exists:materiels,id'],
            'numero_inventaire' => ['nullable', 'string', 'max:100', 'unique:immobilisations,numero_inventaire'],
            'numero_serie' => ['required', 'string', 'max:100'],
            'date_acquisition' => ['nullable', 'date'],
            'valeur_acquisition' => ['nullable', 'numeric', 'min:0'],
            'etat' => ['required', 'in:bon,moyen,mauvais'],
            'statut' => ['required', 'in:en_stock,affecte,maintenance,reforme'],
            'site_id' => ['nullable', 'exists:sites,id'],
            'emplacement' => ['nullable', 'string', 'max:255'],
        ]);

        if (empty($data['numero_inventaire'])) {
            $materiel = Materiel::with('family')->findOrFail($data['materiel_id']);
            $familyName = mb_strtolower($materiel->family->nom_famille ?? '');
            $prefix = str_contains($familyName, 'informatique') ? 'SRM-info-' : 'SRM-mat-';

            do {
                $candidate = $prefix . random_int(10000, 99999);
            } while (Immobilisation::where('numero_inventaire', $candidate)->exists());

            $data['numero_inventaire'] = $candidate;
        }

        Immobilisation::create($data);

        return back()->with('success', 'Immobilisation enregistrée avec succès.');
    }

    public function update(Request $request, Immobilisation $immobilisation): RedirectResponse
    {
        $data = $request->validate([
            'materiel_id' => ['required', 'exists:materiels,id'],
            'numero_inventaire' => ['required', 'string', 'max:100', 'unique:immobilisations,numero_inventaire,'.$immobilisation->id],
            'numero_serie' => ['required', 'string', 'max:100'],
            'date_acquisition' => ['nullable', 'date'],
            'valeur_acquisition' => ['nullable', 'numeric', 'min:0'],
            'etat' => ['required', 'in:bon,moyen,mauvais'],
            'statut' => ['required', 'in:en_stock,affecte,maintenance,reforme'],
            'site_id' => ['nullable', 'exists:sites,id'],
            'emplacement' => ['nullable', 'string', 'max:255'],
        ]);

        $immobilisation->update($data);

        return back()->with('success', 'Immobilisation mise à jour.');
    }

    public function destroy(Immobilisation $immobilisation): RedirectResponse
    {
        $immobilisation->delete();

        return back()->with('success', 'Immobilisation supprimée.');
    }
}
