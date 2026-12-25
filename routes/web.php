<?php

use App\Http\Controllers\Admin\AffectationController;
use App\Http\Controllers\Admin\AssignmentPdfController;
use App\Http\Controllers\Admin\CatalogController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\EmplacementController;
use App\Http\Controllers\Admin\EmployeeController;
use App\Http\Controllers\Admin\ImmobilisationController;
use App\Http\Controllers\Admin\OrganisationController;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Auth::check()
        ? redirect()->route('admin.dashboard')
        : redirect()->route('login');
});

// Authentication
Route::get('/login', function () {
    if (Auth::check()) {
        return redirect()->route('admin.dashboard');
    }

    return Inertia::render('Auth/Login');
})->name('login');

Route::post('/login', function (Request $request) {
    $validated = $request->validate([
        'nom' => ['required', 'string'],
        'password' => ['required', 'string'],
    ], [
        'nom.required' => 'Le nom est obligatoire.',
        'password.required' => 'Le mot de passe est obligatoire.',
    ]);

    $user = User::whereRaw('LOWER(name) = ?', [mb_strtolower(trim($validated['nom']))])
        ->first();

    if (! $user || ! \Illuminate\Support\Facades\Hash::check($validated['password'], $user->password)) {
        return back()->withErrors([
            'auth' => 'Nom ou mot de passe invalide.',
        ])->onlyInput('nom');
    }

    Auth::login($user);
    $request->session()->regenerate();

    return redirect()->intended(route('admin.dashboard'));
})->name('login.attempt');

Route::post('/logout', function (Request $request) {
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return redirect()->route('login');
})->name('logout');

// Super Admin Routes (7 requested modules)
Route::middleware('auth')->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/organisation', [OrganisationController::class, 'index'])->name('organisation');
    Route::post('/organisation/directions', [OrganisationController::class, 'storeDirection'])->name('organisation.directions.store');
    Route::put('/organisation/directions/{direction}', [OrganisationController::class, 'updateDirection'])->name('organisation.directions.update');
    Route::delete('/organisation/directions/{direction}', [OrganisationController::class, 'destroyDirection'])->name('organisation.directions.destroy');
    Route::post('/organisation/departements', [OrganisationController::class, 'storeDepartement'])->name('organisation.departements.store');
    Route::put('/organisation/departements/{departement}', [OrganisationController::class, 'updateDepartement'])->name('organisation.departements.update');
    Route::delete('/organisation/departements/{departement}', [OrganisationController::class, 'destroyDepartement'])->name('organisation.departements.destroy');
    Route::post('/organisation/divisions', [OrganisationController::class, 'storeDivision'])->name('organisation.divisions.store');
    Route::put('/organisation/divisions/{division}', [OrganisationController::class, 'updateDivision'])->name('organisation.divisions.update');
    Route::delete('/organisation/divisions/{division}', [OrganisationController::class, 'destroyDivision'])->name('organisation.divisions.destroy');
    Route::post('/organisation/services', [OrganisationController::class, 'storeService'])->name('organisation.services.store');
    Route::put('/organisation/services/{service}', [OrganisationController::class, 'updateService'])->name('organisation.services.update');
    Route::delete('/organisation/services/{service}', [OrganisationController::class, 'destroyService'])->name('organisation.services.destroy');
    Route::post('/organisation/fonctions', [OrganisationController::class, 'storeFonction'])->name('organisation.fonctions.store');
    Route::put('/organisation/fonctions/{fonction}', [OrganisationController::class, 'updateFonction'])->name('organisation.fonctions.update');
    Route::delete('/organisation/fonctions/{fonction}', [OrganisationController::class, 'destroyFonction'])->name('organisation.fonctions.destroy');
    Route::post('/organisation/provinces', [OrganisationController::class, 'storeProvince'])->name('organisation.provinces.store');
    Route::put('/organisation/provinces/{province}', [OrganisationController::class, 'updateProvince'])->name('organisation.provinces.update');
    Route::delete('/organisation/provinces/{province}', [OrganisationController::class, 'destroyProvince'])->name('organisation.provinces.destroy');
    Route::post('/organisation/sites', [OrganisationController::class, 'storeSite'])->name('organisation.sites.store');
    Route::put('/organisation/sites/{site}', [OrganisationController::class, 'updateSite'])->name('organisation.sites.update');
    Route::delete('/organisation/sites/{site}', [OrganisationController::class, 'destroySite'])->name('organisation.sites.destroy');

    // 2. Gestion des familles
    Route::get('/familles', [CatalogController::class, 'index'])->name('familles');
    Route::post('/materiels', [CatalogController::class, 'storeMateriel'])->name('materiels.store');
    Route::put('/materiels/{materiel}', [CatalogController::class, 'updateMateriel'])->name('materiels.update');
    Route::delete('/materiels/{materiel}', [CatalogController::class, 'destroyMateriel'])->name('materiels.destroy');

    Route::get('/marques', [CatalogController::class, 'marques'])->name('marques');
    Route::post('/marques', [CatalogController::class, 'storeMarque'])->name('marques.store');
    Route::put('/marques/{marque}', [CatalogController::class, 'updateMarque'])->name('marques.update');
    Route::delete('/marques/{marque}', [CatalogController::class, 'destroyMarque'])->name('marques.destroy');

    Route::get('/modeles', [CatalogController::class, 'modeles'])->name('modeles');
    Route::post('/modeles', [CatalogController::class, 'storeModele'])->name('modeles.store');
    Route::put('/modeles/{modele}', [CatalogController::class, 'updateModele'])->name('modeles.update');
    Route::delete('/modeles/{modele}', [CatalogController::class, 'destroyModele'])->name('modeles.destroy');

    // 3. Gestion des immobilisations
    Route::get('/immobilisations', [ImmobilisationController::class, 'index'])->name('immobilisations');
    Route::get('/immobilisations/{immobilisation}', [ImmobilisationController::class, 'show'])->name('immobilisations.show');
    Route::post('/immobilisations', [ImmobilisationController::class, 'store'])->name('immobilisations.store');
    Route::put('/immobilisations/{immobilisation}', [ImmobilisationController::class, 'update'])->name('immobilisations.update');
    Route::delete('/immobilisations/{immobilisation}', [ImmobilisationController::class, 'destroy'])->name('immobilisations.destroy');

    // 4. Gestion des affectations + PDF
    Route::get('/affectations', [AffectationController::class, 'index'])->name('affectations');
    Route::post('/affectations', [AffectationController::class, 'store'])->name('affectations.store');
    Route::post('/affectations/{affectation}/cloture', [AffectationController::class, 'cloture'])->name('affectations.cloture');
    Route::delete('/affectations/{affectation}', [AffectationController::class, 'destroy'])->name('affectations.destroy');
    Route::get('/affectations/{affectation}/pdf/preview', [AssignmentPdfController::class, 'preview'])->name('affectations.pdf.preview');
    Route::get('/affectations/{affectation}/pdf/download', [AssignmentPdfController::class, 'download'])->name('affectations.pdf.download');

    // 5. Gestion des emplacements (view only, no create button)
    Route::get('/emplacements', [EmplacementController::class, 'index'])->name('emplacements');
    Route::delete('/emplacements/{site}', [EmplacementController::class, 'destroy'])->name('emplacements.destroy');

    // 6. Gestion du personnel + Employee Profile
    Route::get('/personnel', [EmployeeController::class, 'index'])->name('personnel');
    Route::get('/personnel/{employee}', [EmployeeController::class, 'show'])->name('personnel.show');
    Route::post('/personnel', [EmployeeController::class, 'store'])->name('personnel.store');
    Route::put('/personnel/{employee}', [EmployeeController::class, 'update'])->name('personnel.update');
    Route::post('/personnel/{employee}/toggle-statut', [EmployeeController::class, 'toggleStatut'])->name('personnel.toggle-statut');
    Route::delete('/personnel/{employee}', [EmployeeController::class, 'destroy'])->name('personnel.destroy');

    // 7. Profil
    Route::get('/profil', function () {
        $user = Auth::user();
        $employee = $user?->employee?->load([
            'direction',
            'departement',
            'division',
            'service',
            'fonction',
            'province',
            'site',
        ]);

        return Inertia::render('Admin/Profil', [
            'employee' => $employee,
            'user' => $user,
        ]);
    })->name('profil');

    Route::put('/profil/password', function (\Illuminate\Http\Request $request) {
        $data = $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'string', 'min:6', 'confirmed'],
        ]);

        $request->user()->update([
            'password' => \Illuminate\Support\Facades\Hash::make($data['password']),
        ]);

        return back()->with('success', 'Mot de passe mis à jour avec succès.');
    })->name('profil.password');
});
