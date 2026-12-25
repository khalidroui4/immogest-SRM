<?php

namespace Tests\Feature;

use App\Models\Departement;
use App\Models\Direction;
use App\Models\Division;
use App\Models\Employee;
use App\Models\Fonction;
use App\Models\Province;
use App\Models\Service;
use App\Models\Site;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class EmployeeHierarchyTest extends TestCase
{
    use RefreshDatabase;

    public function test_employee_can_be_created_and_edited_with_a_valid_hierarchy(): void
    {
        $this->actingAs(User::factory()->create());
        $hierarchy = $this->hierarchy();

        $payload = [
            'matricule' => 'EMP-001', 'nom_complet' => 'Sara El Amrani',
            'province_id' => $hierarchy['province']->id, 'site_id' => $hierarchy['site']->id,
            'direction_id' => $hierarchy['direction']->id, 'departement_id' => $hierarchy['departement']->id,
            'division_id' => $hierarchy['division']->id, 'service_id' => $hierarchy['service']->id,
            'fonction_id' => $hierarchy['fonction']->id,
        ];

        $this->post('/admin/personnel', $payload)->assertSessionHasNoErrors();
        $employee = Employee::where('matricule', 'EMP-001')->firstOrFail();
        $this->assertSame('Sara El Amrani', $employee->nom_complet);

        $payload['nom_complet'] = 'Salma El Amrani';
        $payload['matricule'] = 'EMP-001';
        $this->put("/admin/personnel/{$employee->id}", $payload)->assertSessionHasNoErrors();
        $this->assertDatabaseHas('employees', ['id' => $employee->id, 'nom_complet' => 'Salma El Amrani']);
    }

    public function test_employee_creation_rejects_each_invalid_parent_child_pair(): void
    {
        $this->actingAs(User::factory()->create());
        $hierarchy = $this->hierarchy();
        $otherProvince = Province::create(['nom_province' => 'Autre province']);
        $otherSite = Site::create(['nom_site' => 'Site non associé', 'province_id' => $otherProvince->id]);
        $otherDirection = Direction::create(['nom_direction' => 'Direction non associée']);
        $otherDirection->sites()->attach($hierarchy['site']->id);
        $otherDepartment = Departement::create(['nom_departement' => 'Département étranger', 'direction_id' => $otherDirection->id]);
        $otherDivision = Division::create(['nom_division' => 'Division étrangère', 'departement_id' => $otherDepartment->id]);
        $otherService = Service::create(['nom_service' => 'Service étranger', 'division_id' => $otherDivision->id]);

        $base = [
            'matricule' => 'EMP-INVALID', 'nom_complet' => 'Test Personne',
            'province_id' => $hierarchy['province']->id, 'site_id' => $hierarchy['site']->id,
            'direction_id' => $hierarchy['direction']->id, 'departement_id' => $hierarchy['departement']->id,
            'division_id' => $hierarchy['division']->id, 'service_id' => $hierarchy['service']->id,
        ];

        $cases = [
            ['province_id' => $otherProvince->id, 'site_id' => $hierarchy['site']->id, 'error' => 'site_id'],
            ['province_id' => $otherProvince->id, 'site_id' => $otherSite->id, 'direction_id' => $hierarchy['direction']->id, 'error' => 'direction_id'],
            ['direction_id' => $otherDirection->id, 'departement_id' => $hierarchy['departement']->id, 'error' => 'departement_id'],
            ['direction_id' => $otherDirection->id, 'departement_id' => $otherDepartment->id, 'division_id' => $hierarchy['division']->id, 'error' => 'division_id'],
            ['direction_id' => $otherDirection->id, 'departement_id' => $otherDepartment->id, 'division_id' => $otherDivision->id, 'service_id' => $hierarchy['service']->id, 'error' => 'service_id'],
        ];

        foreach ($cases as $index => $case) {
            $payload = array_merge($base, $case);
            $error = $payload['error'];
            unset($payload['error']);
            $payload['matricule'] .= '-'.$index;
            $this->post('/admin/personnel', $payload)->assertSessionHasErrors($error);
        }
    }

    public function test_employee_full_name_is_unique_without_splitting_or_case_variants(): void
    {
        $this->actingAs(User::factory()->create());
        Employee::create(['matricule' => 'EMP-NAME-1', 'nom_complet' => 'Sara El Amrani', 'statut' => 'actif']);

        $this->post('/admin/personnel', [
            'matricule' => 'EMP-NAME-2',
            'nom_complet' => 'sara el amrani',
        ])->assertSessionHasErrors('nom_complet');
    }

    public function test_personnel_filters_combine_on_the_server_and_keep_name_search_portable(): void
    {
        $this->actingAs(User::factory()->create());
        $hierarchy = $this->hierarchy();
        $employee = Employee::create([
            'matricule' => 'EMP-FILTER-1', 'nom_complet' => 'Ada Lovelace',
            'direction_id' => $hierarchy['direction']->id, 'departement_id' => $hierarchy['departement']->id,
            'division_id' => $hierarchy['division']->id, 'service_id' => $hierarchy['service']->id,
            'province_id' => $hierarchy['province']->id, 'site_id' => $hierarchy['site']->id,
            'fonction_id' => $hierarchy['fonction']->id, 'statut' => 'actif',
        ]);
        Employee::create([
            'matricule' => 'EMP-FILTER-2', 'nom_complet' => 'Ada Byron',
            'direction_id' => $hierarchy['direction']->id, 'departement_id' => $hierarchy['departement']->id,
            'division_id' => $hierarchy['division']->id, 'service_id' => $hierarchy['service']->id,
            'province_id' => $hierarchy['province']->id, 'site_id' => $hierarchy['site']->id,
            'fonction_id' => $hierarchy['fonction']->id, 'statut' => 'actif',
        ]);

        $this->get('/admin/personnel?'.http_build_query([
            'matricule' => 'FILTER-1', 'nom_complet' => 'ada love', 'fonction_id' => $hierarchy['fonction']->id,
            'direction_id' => $hierarchy['direction']->id, 'departement_id' => $hierarchy['departement']->id,
            'division_id' => $hierarchy['division']->id, 'service_id' => $hierarchy['service']->id,
            'province_id' => $hierarchy['province']->id, 'site_id' => $hierarchy['site']->id,
        ]))->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Personnel')
            ->where('employees.total', 1)
            ->where('employees.data.0.id', $employee->id)
            ->where('filters.matricule', 'FILTER-1')
            ->where('filters.nom_complet', 'ada love'));
    }

    private function hierarchy(): array
    {
        $province = Province::create(['nom_province' => 'Province test']);
        $site = Site::create(['nom_site' => 'Site test', 'province_id' => $province->id]);
        $direction = Direction::create(['nom_direction' => 'Direction test']);
        $direction->sites()->attach($site->id);
        $departement = Departement::create(['nom_departement' => 'Département test', 'direction_id' => $direction->id]);
        $division = Division::create(['nom_division' => 'Division test', 'departement_id' => $departement->id]);
        $service = Service::create(['nom_service' => 'Service test', 'division_id' => $division->id]);
        $fonction = Fonction::create(['nom_fonction' => 'Fonction test']);

        return compact('province', 'site', 'direction', 'departement', 'division', 'service', 'fonction');
    }
}
