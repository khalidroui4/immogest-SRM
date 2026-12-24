<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Affectation;
use App\Models\Employee;
use App\Models\Immobilisation;
use App\Services\AffectationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class AffectationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Affectations', [
            'affectations' => Affectation::with([
                'employee.direction',
                'employee.departement',
                'employee.division',
                'employee.service',
                'employee.fonction',
                'employee.province',
                'employee.site',
                'details.immobilisation.materiel',
            ])
                ->latest()
                ->get(),
            'employees' => Employee::where('statut', 'actif')->orderBy('nom')->get(),
            'availableAssets' => Immobilisation::with('materiel')
                ->where('statut', 'en_stock')
                ->orderBy('numero_inventaire')
                ->get(),
        ]);
    }

    public function store(Request $request, AffectationService $service): RedirectResponse
    {
        $data = $request->validate([
            'reference_affectation' => ['required', 'string', 'max:100', 'unique:affectations,reference_affectation'],
            'employee_id' => ['required', 'exists:employees,id'],
            'date_affectation' => ['required', 'date'],
            'immobilisation_ids' => ['required', 'array', 'min:1'],
            'immobilisation_ids.*' => ['exists:immobilisations,id'],
            'affectateur' => ['nullable', 'string', 'max:255'],
            'responsable_hierarchique' => ['nullable', 'string', 'max:255'],
            'responsable_repartition' => ['nullable', 'string', 'max:255'],
        ]);

        $affectation = $service->createAffectation(
            $data,
            $data['immobilisation_ids'],
            Auth::id()
        );

        $affectation->update(['statut' => 'valide']);

        return back()->with('success', 'Affectation créée avec succès.');
    }

    public function cloture(Affectation $affectation): RedirectResponse
    {
        if (!$affectation->cloture) {
            foreach ($affectation->details as $detail) {
                $detail->immobilisation?->update(['statut' => 'en_stock']);
            }
            $affectation->update([
                'cloture' => true,
                'date_cloture' => now()->toDateString(),
            ]);
        }

        return back()->with('success', 'Affectation clôturée et matériel remis en stock.');
    }

    public function destroy(Affectation $affectation): RedirectResponse
    {
        foreach ($affectation->details as $detail) {
            $detail->immobilisation?->update(['statut' => 'en_stock']);
        }
        $affectation->delete();

        return back()->with('success', 'Affectation annulée et matériel remis en stock.');
    }
}
