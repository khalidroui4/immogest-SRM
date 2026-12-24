<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Family;
use App\Models\Marque;
use App\Models\Materiel;
use App\Models\Modele;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CatalogController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Familles', [
            'families' => Family::withCount('materiels')->orderBy('nom_famille')->get(),
            'marques' => Marque::orderBy('nom_marque')->get(),
            'modeles' => Modele::orderBy('nom_modele')->get(),
            'materiels' => Materiel::with(['family', 'marque', 'modele'])->latest()->get(),
        ]);
    }

    public function storeMateriel(Request $request): RedirectResponse
    {
        $data = $this->validateMateriel($request);

        Materiel::create($data);

        return back()->with('success', 'Matériel ajouté avec succès.');
    }

    public function updateMateriel(Request $request, Materiel $materiel): RedirectResponse
    {
        $data = $this->validateMateriel($request);

        $materiel->update($data);

        return back()->with('success', 'Matériel mis à jour.');
    }

    private function validateMateriel(Request $request): array
    {
        $data = $request->validate([
            'designation' => ['required', 'string', 'max:255'],
            'marque_id' => ['required', 'exists:marques,id'],
            'modele_id' => ['required', 'exists:modeles,id'],
            'quantite' => ['required', 'integer', 'min:0'],
        ]);

        $marque = Marque::find($data['marque_id']);
        $modele = Modele::find($data['modele_id']);

        $data['family_id'] = $marque?->family_id ?? $modele?->family_id ?? Family::first()?->id;
        $data['caracteristiques'] = $modele?->caracteristiques;

        return $data;
    }

    public function marques(): Response
    {
        return Inertia::render('Admin/Marques', [
            'marques' => Marque::with('family')->orderBy('nom_marque')->get(),
            'families' => Family::orderBy('nom_famille')->get(),
        ]);
    }

    public function storeMarque(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nom_marque' => ['required', 'string', 'max:255', 'unique:marques,nom_marque'],
            'family_id' => ['nullable', 'exists:families,id'],
            'description' => ['nullable', 'string'],
        ]);

        Marque::create($data);

        return back()->with('success', 'Marque ajoutée avec succès.');
    }

    public function updateMarque(Request $request, Marque $marque): RedirectResponse
    {
        $data = $request->validate([
            'nom_marque' => ['required', 'string', 'max:255', 'unique:marques,nom_marque,' . $marque->id],
            'family_id' => ['nullable', 'exists:families,id'],
            'description' => ['nullable', 'string'],
        ]);

        $marque->update($data);

        return back()->with('success', 'Marque mise à jour.');
    }

    public function destroyMarque(Marque $marque): RedirectResponse
    {
        $marque->delete();

        return back()->with('success', 'Marque supprimée.');
    }

    public function modeles(): Response
    {
        return Inertia::render('Admin/Modeles', [
            'modeles' => Modele::with(['marque', 'family'])->orderBy('nom_modele')->get(),
            'marques' => Marque::with('family')->orderBy('nom_marque')->get(),
            'families' => Family::orderBy('nom_famille')->get(),
        ]);
    }

    public function storeModele(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nom_modele' => ['required', 'string', 'max:255'],
            'marque_id' => ['required', 'exists:marques,id'],
            'family_id' => ['nullable', 'exists:families,id'],
            'caracteristiques' => ['nullable', 'string'],
        ]);

        Modele::create($data);

        return back()->with('success', 'Modèle ajouté avec succès.');
    }

    public function updateModele(Request $request, Modele $modele): RedirectResponse
    {
        $data = $request->validate([
            'nom_modele' => ['required', 'string', 'max:255'],
            'marque_id' => ['required', 'exists:marques,id'],
            'family_id' => ['nullable', 'exists:families,id'],
            'caracteristiques' => ['nullable', 'string'],
        ]);

        $modele->update($data);

        return back()->with('success', 'Modèle mis à jour.');
    }

    public function destroyModele(Modele $modele): RedirectResponse
    {
        $modele->delete();

        return back()->with('success', 'Modèle supprimé.');
    }

    public function destroyMateriel(Materiel $materiel): RedirectResponse
    {
        $materiel->delete();

        return back()->with('success', 'Matériel supprimé.');
    }
}
