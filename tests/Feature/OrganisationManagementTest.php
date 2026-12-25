<?php

namespace Tests\Feature;

use App\Models\Employee;
use App\Models\Direction;
use App\Models\Departement;
use App\Models\Province;
use App\Models\Site;
use App\Models\User;
use Database\Seeders\OrganisationSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class OrganisationManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_existing_emplacement_delete_route_also_protects_referenced_sites(): void
    {
        $this->actingAs(User::factory()->create());
        $province = Province::create(['nom_province' => 'Province test']);
        $site = Site::create(['nom_site' => 'Site utilisé', 'province_id' => $province->id]);
        Employee::create(['matricule' => 'EMP-SITE', 'nom_complet' => 'Test Employé', 'site_id' => $site->id, 'statut' => 'actif']);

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
