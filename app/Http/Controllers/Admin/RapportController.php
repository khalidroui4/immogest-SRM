<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Affectation;
use App\Models\Direction;
use App\Models\Document;
use App\Models\Employee;
use App\Models\Immobilisation;
use App\Models\Maintenance;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class RapportController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Rapports', [
            'documents' => Document::with('uploader')->latest()->get(),
            'summary' => [
                'total_assets' => Immobilisation::count(),
                'total_value' => Immobilisation::sum('valeur_acquisition') ?? 0,
                'total_employees' => Employee::count(),
                'total_directions' => Direction::count(),
                'total_affectations' => Affectation::count(),
                'total_maintenances' => Maintenance::count(),
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'type_document' => ['required', 'in:affectation,restitution,transfert,acquisition,autre'],
            'titre' => ['required', 'string', 'max:255'],
            'chemin_fichier' => ['required', 'string', 'max:255'],
        ]);

        $data['uploaded_by'] = Auth::id();
        Document::create($data);

        return back()->with('success', 'Document enregistré.');
    }

    public function destroy(Document $document): RedirectResponse
    {
        $document->delete();

        return back()->with('success', 'Document supprimé.');
    }
}
