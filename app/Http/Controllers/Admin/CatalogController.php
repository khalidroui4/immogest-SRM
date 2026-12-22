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
            'family_id' => ['required', 'exists:families,id'],
            'marque' => ['nullable', 'string', 'max:255'],
            'modele' => ['nullable', 'string', 'max:255'],
            'quantite' => ['required', 'integer', 'min:0'],
            'caracteristiques' => ['nullable', 'string'],
        ]);

        $marqueName = trim((string) ($data['marque'] ?? ''));
        $modeleName = trim((string) ($data['modele'] ?? ''));

        $data['marque_id'] = $marqueName !== ''
            ? Marque::firstOrCreate(['nom_marque' => $marqueName])->id
            : null;
        $data['modele_id'] = ($modeleName !== '' && $data['marque_id'] !== null)
            ? Modele::firstOrCreate([
                'nom_modele' => $modeleName,
                'marque_id' => $data['marque_id'],
            ])->id
            : null;

        unset($data['marque'], $data['modele']);

        return $data;
    }

    public function destroyMateriel(Materiel $materiel): RedirectResponse
    {
        $materiel->delete();

        return back()->with('success', 'Matériel supprimé.');
    }
}
