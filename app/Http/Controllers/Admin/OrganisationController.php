<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Departement;
use App\Models\Direction;
use App\Models\Fonction;
use App\Models\Province;
use App\Models\Site;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrganisationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Organisation', [
            'directions' => Direction::withCount('departements')->latest()->get(),
            'departements' => Departement::with('direction')->latest()->get(),
            'fonctions' => Fonction::latest()->get(),
            'provinces' => Province::orderBy('nom_province')->get(),
            'sites' => Site::with('province')->latest()->get(),
        ]);
    }

    public function storeDirection(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nom_direction' => ['required', 'string', 'max:255', 'unique:directions,nom_direction'],
            'description' => ['nullable', 'string'],
        ]);
        Direction::create($data);

        return back()->with('success', 'Direction ajoutée avec succès.');
    }

    public function updateDirection(Request $request, Direction $direction): RedirectResponse
    {
        $data = $request->validate([
            'nom_direction' => ['required', 'string', 'max:255', 'unique:directions,nom_direction,'.$direction->id],
            'description' => ['nullable', 'string'],
        ]);
        $direction->update($data);

        return back()->with('success', 'Direction mise à jour.');
    }

    public function destroyDirection(Direction $direction): RedirectResponse
    {
        $direction->delete();

        return back()->with('success', 'Direction supprimée.');
    }

    public function storeDepartement(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nom_departement' => ['required', 'string', 'max:255'],
            'direction_id' => ['required', 'exists:directions,id'],
            'description' => ['nullable', 'string'],
        ]);
        Departement::create($data);

        return back()->with('success', 'Département ajouté avec succès.');
    }

    public function destroyDepartement(Departement $departement): RedirectResponse
    {
        $departement->delete();

        return back()->with('success', 'Département supprimé.');
    }

    public function storeFonction(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nom_fonction' => ['required', 'string', 'max:255', 'unique:fonctions,nom_fonction'],
            'description' => ['nullable', 'string'],
        ]);
        Fonction::create($data);

        return back()->with('success', 'Fonction ajoutée avec succès.');
    }

    public function destroyFonction(Fonction $fonction): RedirectResponse
    {
        $fonction->delete();

        return back()->with('success', 'Fonction supprimée.');
    }

    public function storeSite(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nom_site' => ['required', 'string', 'max:255'],
            'code_site' => ['nullable', 'string', 'max:50', 'unique:sites,code_site'],
            'province_id' => ['required', 'exists:provinces,id'],
            'adresse' => ['nullable', 'string', 'max:255'],
        ]);
        Site::create($data);

        return back()->with('success', 'Site ajouté avec succès.');
    }

    public function destroySite(Site $site): RedirectResponse
    {
        $site->delete();

        return back()->with('success', 'Site supprimé.');
    }
}
