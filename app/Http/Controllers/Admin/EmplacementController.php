<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Immobilisation;
use App\Models\Province;
use App\Models\Site;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EmplacementController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Emplacements', [
            'sites' => Site::with('province')->withCount('immobilisations')->latest()->get(),
            'provinces' => Province::orderBy('nom_province')->get(),
            'immobilisations' => Immobilisation::with(['materiel', 'site.province'])->latest()->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nom_site' => ['required', 'string', 'max:255'],
            'code_site' => ['nullable', 'string', 'max:50', 'unique:sites,code_site'],
            'province_id' => ['required', 'exists:provinces,id'],
            'adresse' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
        ]);

        Site::create($data);

        return back()->with('success', 'Emplacement / Site ajouté avec succès.');
    }

    public function destroy(Site $site): RedirectResponse
    {
        if ($site->employees()->exists() || $site->immobilisations()->exists()) {
            return back()->with('error', 'Ce site est utilisé par des employés ou des immobilisations.');
        }

        $site->delete();

        return back()->with('success', 'Site supprimé.');
    }
}
