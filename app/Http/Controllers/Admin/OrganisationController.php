<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Departement;
use App\Models\Direction;
use App\Models\Division;
use App\Models\Employee;
use App\Models\Fonction;
use App\Models\Province;
use App\Models\Service;
use App\Models\Site;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class OrganisationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Organisation', [
            'directions' => Direction::with('sites:id,nom_site')->withCount('departements')->orderBy('nom_direction')->get(),
            'departements' => Departement::with('direction')->withCount('divisions')->orderBy('nom_departement')->get(),
            'divisions' => Division::with('departement')->withCount('services')->orderBy('nom_division')->get(),
            'services' => Service::with('division')->orderBy('nom_service')->get(),
            'fonctions' => Fonction::orderBy('nom_fonction')->get(),
            'provinces' => Province::withCount('sites')->orderBy('nom_province')->get(),
            'sites' => Site::with('province')->withCount('employees')->orderBy('nom_site')->get(),
        ]);
    }

    public function storeDirection(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nom_direction' => ['required', 'string', 'max:255', 'unique:directions,nom_direction'],
            'description' => ['nullable', 'string'],
            'site_ids' => ['nullable', 'array'],
            'site_ids.*' => ['integer', 'distinct', 'exists:sites,id'],
        ]);
        $siteIds = $data['site_ids'] ?? [];
        unset($data['site_ids']);
        $direction = Direction::create($data);
        $direction->sites()->sync($siteIds);

        return back()->with('success', 'Direction ajoutée avec succès.');
    }

    public function updateDirection(Request $request, Direction $direction): RedirectResponse
    {
        $data = $request->validate([
            'nom_direction' => ['required', 'string', 'max:255', Rule::unique('directions', 'nom_direction')->ignore($direction->id)],
            'description' => ['nullable', 'string'],
            'site_ids' => ['nullable', 'array'],
            'site_ids.*' => ['integer', 'distinct', 'exists:sites,id'],
        ]);
        $siteIds = $data['site_ids'] ?? [];
        unset($data['site_ids']);
        $removedSiteIds = $direction->sites()->whereNotIn('sites.id', $siteIds)->pluck('sites.id');
        if ($removedSiteIds->isNotEmpty() && $direction->employees()->whereIn('site_id', $removedSiteIds)->exists()) {
            return back()->with('error', 'Une direction ne peut pas être dissociée d’un site utilisé par ses employés.');
        }
        $direction->update($data);
        $direction->sites()->sync($siteIds);

        return back()->with('success', 'Direction mise à jour.');
    }

    public function destroyDirection(Direction $direction): RedirectResponse
    {
        if ($direction->departements()->exists() || $direction->employees()->exists()) {
            return back()->with('error', 'Cette direction est utilisée par des départements ou des employés.');
        }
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

    public function updateDepartement(Request $request, Departement $departement): RedirectResponse
    {
        $data = $request->validate([
            'nom_departement' => ['required', 'string', 'max:255'],
            'direction_id' => ['required', 'exists:directions,id'],
            'description' => ['nullable', 'string'],
        ]);
        if ((int) $data['direction_id'] !== (int) $departement->direction_id && ($departement->divisions()->exists() || $departement->employees()->exists())) {
            return back()->with('error', 'Réaffectez d’abord les divisions et les employés avant de changer la direction du département.');
        }
        $departement->update($data);

        return back()->with('success', 'Département mis à jour.');
    }

    public function destroyDepartement(Departement $departement): RedirectResponse
    {
        if ($departement->divisions()->exists() || $departement->employees()->exists()) {
            return back()->with('error', 'Ce département est utilisé par des divisions ou des employés.');
        }
        $departement->delete();

        return back()->with('success', 'Département supprimé.');
    }

    public function storeDivision(Request $request): RedirectResponse
    {
        Division::create($request->validate([
            'nom_division' => ['required', 'string', 'max:255'],
            'departement_id' => ['required', 'exists:departements,id'],
            'description' => ['nullable', 'string'],
        ]));

        return back()->with('success', 'Division ajoutée avec succès.');
    }

    public function updateDivision(Request $request, Division $division): RedirectResponse
    {
        $data = $request->validate([
            'nom_division' => ['required', 'string', 'max:255'],
            'departement_id' => ['required', 'exists:departements,id'],
            'description' => ['nullable', 'string'],
        ]);
        if ((int) $data['departement_id'] !== (int) $division->departement_id && ($division->services()->exists() || $division->employees()->exists())) {
            return back()->with('error', 'Réaffectez d’abord les services et les employés avant de changer le département de la division.');
        }
        $division->update($data);

        return back()->with('success', 'Division mise à jour.');
    }

    public function destroyDivision(Division $division): RedirectResponse
    {
        if ($division->services()->exists() || $division->employees()->exists()) {
            return back()->with('error', 'Cette division est utilisée par des services ou des employés.');
        }
        $division->delete();

        return back()->with('success', 'Division supprimée.');
    }

    public function storeService(Request $request): RedirectResponse
    {
        Service::create($request->validate([
            'nom_service' => ['required', 'string', 'max:255'],
            'division_id' => ['required', 'exists:divisions,id'],
            'description' => ['nullable', 'string'],
        ]));

        return back()->with('success', 'Service ajouté avec succès.');
    }

    public function updateService(Request $request, Service $service): RedirectResponse
    {
        $data = $request->validate([
            'nom_service' => ['required', 'string', 'max:255'],
            'division_id' => ['required', 'exists:divisions,id'],
            'description' => ['nullable', 'string'],
        ]);
        if ((int) $data['division_id'] !== (int) $service->division_id && $service->employees()->exists()) {
            return back()->with('error', 'Réaffectez d’abord les employés avant de changer la division du service.');
        }
        $service->update($data);

        return back()->with('success', 'Service mis à jour.');
    }

    public function destroyService(Service $service): RedirectResponse
    {
        if ($service->employees()->exists()) {
            return back()->with('error', 'Ce service est affecté à des employés.');
        }
        $service->delete();

        return back()->with('success', 'Service supprimé.');
    }

    public function storeFonction(Request $request): RedirectResponse
    {
        Fonction::create($request->validate([
            'nom_fonction' => ['required', 'string', 'max:255', 'unique:fonctions,nom_fonction'],
            'description' => ['nullable', 'string'],
        ]));

        return back()->with('success', 'Fonction ajoutée avec succès.');
    }

    public function updateFonction(Request $request, Fonction $fonction): RedirectResponse
    {
        $fonction->update($request->validate([
            'nom_fonction' => ['required', 'string', 'max:255', Rule::unique('fonctions', 'nom_fonction')->ignore($fonction->id)],
            'description' => ['nullable', 'string'],
        ]));

        return back()->with('success', 'Fonction mise à jour.');
    }

    public function destroyFonction(Fonction $fonction): RedirectResponse
    {
        if ($fonction->employees()->exists()) {
            return back()->with('error', 'Cette fonction est affectée à des employés.');
        }
        $fonction->delete();

        return back()->with('success', 'Fonction supprimée.');
    }

    public function storeProvince(Request $request): RedirectResponse
    {
        Province::create($request->validate([
            'nom_province' => ['required', 'string', 'max:255', 'unique:provinces,nom_province'],
        ]));

        return back()->with('success', 'Province ajoutée avec succès.');
    }

    public function updateProvince(Request $request, Province $province): RedirectResponse
    {
        $province->update($request->validate([
            'nom_province' => ['required', 'string', 'max:255', Rule::unique('provinces', 'nom_province')->ignore($province->id)],
        ]));

        return back()->with('success', 'Province mise à jour.');
    }

    public function destroyProvince(Province $province): RedirectResponse
    {
        if ($province->sites()->exists() || $province->employees()->exists()) {
            return back()->with('error', 'Cette province est utilisée par des sites ou des employés.');
        }
        $province->delete();

        return back()->with('success', 'Province supprimée.');
    }

    public function storeSite(Request $request): RedirectResponse
    {
        Site::create($request->validate([
            'nom_site' => ['required', 'string', 'max:255'],
            'code_site' => ['nullable', 'string', 'max:50', 'unique:sites,code_site'],
            'province_id' => ['required', 'exists:provinces,id'],
            'adresse' => ['nullable', 'string', 'max:255'],
        ]));

        return back()->with('success', 'Site ajouté avec succès.');
    }

    public function updateSite(Request $request, Site $site): RedirectResponse
    {
        $data = $request->validate([
            'nom_site' => ['required', 'string', 'max:255'],
            'code_site' => ['nullable', 'string', 'max:50', Rule::unique('sites', 'code_site')->ignore($site->id)],
            'province_id' => ['required', 'exists:provinces,id'],
            'adresse' => ['nullable', 'string', 'max:255'],
        ]);
        if ((int) $data['province_id'] !== (int) $site->province_id && $site->employees()->exists()) {
            return back()->with('error', 'Réaffectez d’abord les employés avant de changer la province du site.');
        }
        $site->update($data);

        return back()->with('success', 'Site mis à jour.');
    }

    public function destroySite(Site $site): RedirectResponse
    {
        if ($site->employees()->exists() || $site->immobilisations()->exists()) {
            return back()->with('error', 'Ce site est utilisé par des employés ou des immobilisations.');
        }
        $site->delete();

        return back()->with('success', 'Site supprimé.');
    }
}
