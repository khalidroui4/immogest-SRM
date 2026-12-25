<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\Immobilisation;
use App\Models\Materiel;
use App\Models\Site;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'stockMateriels' => (int) Materiel::sum('quantite'),
                'stockImmobilisations' => Immobilisation::where('statut', 'en_stock')->count(),
                'affectedImmobilisations' => Immobilisation::where('statut', 'affecte')->count(),
                'totalEmployees' => Employee::count(),
                'totalSites' => Site::count(),
            ],
        ]);
    }
}
