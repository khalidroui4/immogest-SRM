<?php

namespace Database\Seeders;

use App\Models\Affectation;
use App\Models\AffectationDetail;
use App\Models\Departement;
use App\Models\Direction;
use App\Models\Division;
use App\Models\Employee;
use App\Models\Family;
use App\Models\Fonction;
use App\Models\Immobilisation;
use App\Models\Marque;
use App\Models\Materiel;
use App\Models\Modele;
use App\Models\Province;
use App\Models\Service;
use App\Models\Site;
use App\Models\User;
use Illuminate\Database\Seeder;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::where('matricule', '29042005')->first();
        $provinces = Province::all();

        // 1. Directions, Départements, Divisions, Services, Fonctions
        $dirNames = [
            'Direction Générale',
            'Direction SI et Transformation Digitale',
            'Direction Financière',
            'Direction des Ressources Humaines',
            'Direction Technique',
        ];
        $directions = collect($dirNames)->map(fn ($n) => Direction::firstOrCreate(['nom_direction' => $n]));

        $departements = $directions->map(fn ($d, $i) => Departement::firstOrCreate([
            'nom_departement' => 'Département ' . ($i + 1),
            'direction_id' => $d->id,
        ]));

        $divisions = $departements->map(fn ($dep, $i) => Division::firstOrCreate([
            'nom_division' => 'Division ' . ($i + 1),
            'departement_id' => $dep->id,
        ]));

        $services = $divisions->map(fn ($div, $i) => Service::firstOrCreate([
            'nom_service' => 'Service ' . ($i + 1),
            'division_id' => $div->id,
        ]));

        $fonctions = collect([
            'Ingénieur',
            'Technicien',
            'Comptable',
            'Chef de Service',
            'Assistant Administratif',
        ])->map(fn ($n) => Fonction::firstOrCreate(['nom_fonction' => $n]));

        // 2. Sites across the Souss-Massa provinces
        $sitesData = [
            ['nom_site' => 'Direction Générale SRM-SM', 'code_site' => 'AGD-01', 'adresse' => 'Agadir', 'province' => 'Agadir Ida-Outanane'],
            ['nom_site' => 'SRM SM – Ben Segao', 'code_site' => 'AGD-02', 'adresse' => 'Agadir', 'province' => 'Agadir Ida-Outanane'],
            ['nom_site' => 'SRM Agency Aourir', 'code_site' => 'AGD-03', 'adresse' => 'Aourir', 'province' => 'Agadir Ida-Outanane'],
            ['nom_site' => 'SRM SM Agence Temsia', 'code_site' => 'INZ-01', 'adresse' => 'Temsia', 'province' => 'Inezgane-Aït Melloul'],
            ['nom_site' => 'SRM Aït Melloul', 'code_site' => 'INZ-02', 'adresse' => 'Aït Melloul', 'province' => 'Inezgane-Aït Melloul'],
            ['nom_site' => 'SRM Lqliâa', 'code_site' => 'INZ-03', 'adresse' => 'Lqliâa', 'province' => 'Inezgane-Aït Melloul'],
            ['nom_site' => 'Agence SRM Lqliâa', 'code_site' => 'INZ-04', 'adresse' => 'Lqliâa', 'province' => 'Inezgane-Aït Melloul'],
            ['nom_site' => 'SRM-SM Agence Biougra', 'code_site' => 'CHT-01', 'adresse' => 'Biougra', 'province' => 'Chtouka-Aït Baha'],
            ['nom_site' => 'SRM Souss-Massa Taroudant', 'code_site' => 'TAR-01', 'adresse' => 'Taroudant', 'province' => 'Taroudant'],
            ['nom_site' => 'SRM Oulad Teïma', 'code_site' => 'TAR-02', 'adresse' => 'Oulad Teïma', 'province' => 'Taroudant'],
        ];
        $provincesByName = $provinces->keyBy('nom_province');
        $sites = collect($sitesData)->map(fn ($s, $i) => Site::firstOrCreate(
            ['code_site' => $s['code_site']],
            [
                'nom_site' => $s['nom_site'],
                'province_id' => $provincesByName[$s['province']]->id ?? $provinces[$i % $provinces->count()]->id,
                'adresse' => $s['adresse'],
            ]
        ));

        // 3. Employees
        $employeesData = [
            ['matricule' => 'SRM-1001', 'nom' => 'BENALI', 'prenom' => 'Youssef'],
            ['matricule' => 'SRM-1002', 'nom' => 'EL MANSOURI', 'prenom' => 'Khadija'],
            ['matricule' => 'SRM-1003', 'nom' => 'AIT BRAHIM', 'prenom' => 'Rachid'],
            ['matricule' => 'SRM-1004', 'nom' => 'CHRAIBI', 'prenom' => 'Salma'],
            ['matricule' => 'SRM-1005', 'nom' => 'TAZI', 'prenom' => 'Omar'],
        ];
        $employees = collect($employeesData)->map(fn ($e, $i) => Employee::firstOrCreate(
            ['matricule' => $e['matricule']],
            [
                'nom' => $e['nom'],
                'prenom' => $e['prenom'],
                'fonction_id' => $fonctions[$i]->id,
                'direction_id' => $directions[$i]->id,
                'departement_id' => $departements[$i]->id,
                'division_id' => $divisions[$i]->id,
                'service_id' => $services[$i]->id,
                'province_id' => $provinces[$i % $provinces->count()]->id,
                'site_id' => $sites[$i % $sites->count()]->id,
                'statut' => 'actif',
            ]
        ));

        // 4. ONLY TWO Families
        $famInfo = Family::firstOrCreate(['nom_famille' => 'Matériel informatique']);
        $famMob = Family::firstOrCreate(['nom_famille' => 'Matériel mobilier']);

        // 5. Marques & Modèles
        $dell = Marque::firstOrCreate(['nom_marque' => 'Dell']);
        $logitech = Marque::firstOrCreate(['nom_marque' => 'Logitech']);
        $standard = Marque::firstOrCreate(['nom_marque' => 'Standard']);

        $lat5410 = Modele::firstOrCreate(['marque_id' => $dell->id, 'nom_modele' => 'Latitude 5410']);
        $m185 = Modele::firstOrCreate(['marque_id' => $logitech->id, 'nom_modele' => 'M185']);
        $stdMod = Modele::firstOrCreate(['marque_id' => $standard->id, 'nom_modele' => 'Standard']);

        // 6. Matériels (Designations with quantite)
        $pc = Materiel::firstOrCreate(
            ['designation' => 'PC Portable'],
            ['family_id' => $famInfo->id, 'marque_id' => $dell->id, 'modele_id' => $lat5410->id, 'quantite' => 25, 'caracteristiques' => 'Core i5, 16GB RAM, 512GB SSD']
        );
        $souris = Materiel::firstOrCreate(
            ['designation' => 'Souris'],
            ['family_id' => $famInfo->id, 'marque_id' => $logitech->id, 'modele_id' => $m185->id, 'quantite' => 50, 'caracteristiques' => 'Sans fil USB']
        );
        $bureau = Materiel::firstOrCreate(
            ['designation' => 'Bureau'],
            ['family_id' => $famMob->id, 'marque_id' => $standard->id, 'modele_id' => $stdMod->id, 'quantite' => 30, 'caracteristiques' => 'Bois 140x70cm']
        );
        $chaise = Materiel::firstOrCreate(
            ['designation' => 'Chaise'],
            ['family_id' => $famMob->id, 'marque_id' => $standard->id, 'modele_id' => $stdMod->id, 'quantite' => 45, 'caracteristiques' => 'Ergonomique']
        );

        // 7. Immobilisations
        $assetsData = [
            ['inv' => 'SRM-INFO-001', 'sn' => 'SN-DL-001', 'mat' => $pc->id, 'statut' => 'affecte', 'site' => $sites[0]->id],
            ['inv' => 'SRM-INFO-002', 'sn' => 'SN-DL-002', 'mat' => $pc->id, 'statut' => 'en_stock', 'site' => $sites[1]->id],
            ['inv' => 'SRM-INFO-003', 'sn' => 'SN-LG-001', 'mat' => $souris->id, 'statut' => 'en_stock', 'site' => $sites[2]->id],
            ['inv' => 'SRM-MOB-001', 'sn' => null, 'mat' => $bureau->id, 'statut' => 'affecte', 'site' => $sites[3]->id],
            ['inv' => 'SRM-MOB-002', 'sn' => null, 'mat' => $chaise->id, 'statut' => 'en_stock', 'site' => $sites[4]->id],
        ];
        $assets = collect($assetsData)->map(fn ($a) => Immobilisation::firstOrCreate(
            ['numero_inventaire' => $a['inv']],
            [
                'materiel_id' => $a['mat'],
                'numero_serie' => $a['sn'],
                'etat' => 'bon',
                'statut' => $a['statut'],
                'site_id' => $a['site'],
            ]
        ));

        // 8. Affectations
        $aff1 = Affectation::firstOrCreate(
            ['reference_affectation' => 'AFF-2026-0001'],
            [
                'employee_id' => $employees[0]->id,
                'date_affectation' => now()->toDateString(),
                'statut' => 'valide',
                'created_by' => $admin?->id,
                'affectateur' => 'med khalid',
                'responsable_hierarchique' => 'Chef Service SI',
                'responsable_repartition' => 'Responsable Patrimoine',
            ]
        );
        AffectationDetail::firstOrCreate([
            'affectation_id' => $aff1->id,
            'immobilisation_id' => $assets[0]->id,
        ], ['etat_remise' => 'bon']);
    }
}
