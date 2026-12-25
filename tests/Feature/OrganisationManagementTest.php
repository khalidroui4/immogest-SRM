<?php

namespace Tests\Feature;

use App\Models\Departement;
use App\Models\Direction;
use App\Models\Employee;
use App\Models\Province;
use App\Models\Site;
use App\Models\User;
use Database\Seeders\OrganisationSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class OrganisationManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_organisation_page_loads_each_level_and_direction_site_associations(): void
    {
        $this->actingAs(User::factory()->create());
        $province = Province::create(['nom_province' => 'Province test']);
        $site = Site::create(['nom_site' => 'Site test', 'province_id' => $province->id]);
        $direction = Direction::create(['nom_direction' => 'Direction test']);
        $direction->sites()->attach($site->id);
        $department = Departement::create(['nom_departement' => 'Département test', 'direction_id' => $direction->id]);

        $this->get('/admin/organisation')->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Organisation')
            ->where('directions.0.sites.0.id', $site->id)
            ->where('departements.0.direction_id', $direction->id)
            ->has('divisions')
            ->has('services')
            ->has('fonctions')
            ->where('provinces.0.id', $province->id)
            ->where('sites.0.province_id', $province->id));
    }

    public function test_organisation_deletion_is_blocked_when_parent_is_referenced(): void
    {
        $this->actingAs(User::factory()->create());
        $direction = Direction::create(['nom_direction' => 'Direction test']);
        $department = Departement::create(['nom_departement' => 'Département test', 'direction_id' => $direction->id]);

        $this->delete("/admin/organisation/directions/{$direction->id}")->assertSessionHas('error');
        $this->assertDatabaseHas('directions', ['id' => $direction->id]);
        $this->assertDatabaseHas('departements', ['id' => $department->id]);
    }

    public function test_direction_management_saves_its_many_to_many_site_associations(): void
    {
        $this->actingAs(User::factory()->create());
        $province = Province::create(['nom_province' => 'Province test']);
        $site = Site::create(['nom_site' => 'Site test', 'province_id' => $province->id]);

        $this->post('/admin/organisation/directions', [
            'nom_direction' => 'Direction associée',
            'site_ids' => [$site->id],
        ])->assertSessionHasNoErrors();

        $direction = Direction::where('nom_direction', 'Direction associée')->firstOrFail();
        $this->assertDatabaseHas('direction_site', ['direction_id' => $direction->id, 'site_id' => $site->id]);
    }

    public function test_existing_emplacement_delete_route_also_protects_referenced_sites(): void
    {
        $this->actingAs(User::factory()->create());
        $province = Province::create(['nom_province' => 'Province test']);
        $site = Site::create(['nom_site' => 'Site utilisé', 'province_id' => $province->id]);
        Employee::create(['matricule' => 'EMP-SITE', 'nom' => 'Test', 'prenom' => 'Employé', 'site_id' => $site->id, 'statut' => 'actif']);

        $this->delete("/admin/emplacements/{$site->id}")->assertSessionHas('error');
        $this->assertDatabaseHas('sites', ['id' => $site->id]);
    }

    public function test_organisation_seeder_is_idempotent_and_preserves_existing_parent_links(): void
    {
        $this->seed(OrganisationSeeder::class);
        $counts = [
            Direction::count(), Departement::count(), \App\Models\Division::count(),
            \App\Models\Service::count(), \App\Models\Fonction::count(),
        ];
        $existing = \App\Models\Division::first();
        $parentId = $existing?->departement_id;

        $this->seed(OrganisationSeeder::class);

        $this->assertSame($counts, [
            Direction::count(), Departement::count(), \App\Models\Division::count(),
            \App\Models\Service::count(), \App\Models\Fonction::count(),
        ]);
        if ($existing) {
            $this->assertDatabaseHas('divisions', ['id' => $existing->id, 'departement_id' => $parentId]);
        }
    }
}
