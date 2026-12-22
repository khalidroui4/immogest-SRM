<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Immobilisation;
use App\Models\Maintenance;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MaintenanceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Maintenance', [
            'maintenances' => Maintenance::with('immobilisation.materiel')->latest()->get(),
            'immobilisations' => Immobilisation::with('materiel')->orderBy('numero_inventaire')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'immobilisation_id' => ['required', 'exists:immobilisations,id'],
            'type_maintenance' => ['required', 'in:preventive,corrective'],
            'description_panne' => ['required', 'string'],
            'date_demande' => ['required', 'date'],
            'date_intervention' => ['nullable', 'date'],
            'cout' => ['nullable', 'numeric', 'min:0'],
            'statut' => ['required', 'in:en_attente,en_cours,termine'],
            'observations' => ['nullable', 'string'],
        ]);

        Maintenance::create($data);

        $asset = Immobilisation::find($data['immobilisation_id']);
        if ($asset) {
            $asset->update(['statut' => $data['statut'] === 'termine' ? 'en_stock' : 'maintenance']);
        }

        return back()->with('success', 'Intervention de maintenance enregistrée.');
    }

    public function updateStatus(Request $request, Maintenance $maintenance): RedirectResponse
    {
        $data = $request->validate([
            'statut' => ['required', 'in:en_attente,en_cours,termine'],
        ]);

        $maintenance->update([
            'statut' => $data['statut'],
            'date_cloture' => $data['statut'] === 'termine' ? now()->toDateString() : null,
        ]);

        if ($data['statut'] === 'termine') {
            $maintenance->immobilisation?->update(['statut' => 'en_stock']);
        }

        return back()->with('success', 'Statut de maintenance mis à jour.');
    }

    public function destroy(Maintenance $maintenance): RedirectResponse
    {
        $maintenance->delete();

        return back()->with('success', 'Maintenance supprimée.');
    }
}
