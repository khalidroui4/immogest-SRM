<?php

namespace Database\Seeders;

use App\Models\Departement;
use App\Models\Direction;
use App\Models\Division;
use App\Models\Fonction;
use App\Models\Service;
use Illuminate\Database\Seeder;

class OrganisationSeeder extends Seeder
{
    /**
     * This is provisional reference data, not an authoritative SRM organization chart.
     * Existing child rows whose parent conflicts with this mapping are reported and
     * left untouched so an operator can review and correct them deliberately.
     */
    public function run(): void
    {
        // 1. Directions
        $directions = [
            'Direction Générale',
            'Direction Administrative et Financière',
            'Direction Clientèle',
            'Direction du Contrôle Permanent',
            'Direction des Achats, Moyens Généraux et Logistique',
            'Direction du Capital Humain',
            'Direction Juridique et Assurances',
            'Direction de la Transformation Digitale et des Systèmes d’Information',
            'Direction des Investissements',
            'Direction de l’Exploitation Assainissement Liquide',
            'Direction de l’Exploitation Eau Potable',
            'Direction de l’Exploitation Électricité',
            'Direction de la Gouvernance et de la Gestion des Contrats',
            'Direction de la Normalisation, Qualité et Performance Technique',
            'Direction Préfectorale Agadir Ida-Outanane',
            'Direction Préfectorale Inezgane-Aït Melloul',
            'Direction Provinciale Taroudant',
            'Direction Provinciale Chtouka-Aït Baha',
            'Direction Provinciale Tata',
            'Direction Provinciale Tiznit',
        ];

        $directionMap = [];
        foreach ($directions as $name) {
            $directionMap[$name] = Direction::firstOrCreate(['nom_direction' => $name]);
        }

        // 2. Départements par Direction
        $territorialDeps = [
            'Département Administratif et Financier',
            'Département Ressources Humaines',
            'Département Achats et Logistique',
            'Département Systèmes d’Information',
            'Département Clientèle',
            'Département Études et Travaux',
            'Département Exploitation Eau Potable',
            'Département Exploitation Électricité',
            'Département Exploitation Assainissement',
            'Département Qualité et Sécurité',
        ];

        $departementsByDirection = [
            'Direction Générale' => [
                'Département Secrétariat Général',
                'Département Gouvernance',
                'Département Communication',
                'Département Audit Interne',
                'Département Qualité et Performance',
            ],
            'Direction Administrative et Financière' => [
                'Département Comptabilité',
                'Département Finance et Trésorerie',
                'Département Contrôle de Gestion',
                'Département Gestion Budgétaire',
                'Département Administration Générale',
            ],
            'Direction Clientèle' => [
                'Département Commercial',
                'Département Gestion des Clients',
                'Département Grands Comptes',
                'Département Clients Particuliers',
                'Département Comptage et Fraudes',
                'Département Développement Commercial',
            ],
            'Direction du Contrôle Permanent' => [
                'Département Contrôle Interne',
                'Département Gestion des Risques',
                'Département Contrôle des Procédures',
            ],
            'Direction des Achats, Moyens Généraux et Logistique' => [
                'Département Achats',
                'Département Moyens Généraux',
                'Département Logistique',
                'Département Gestion des Stocks',
            ],
            'Direction du Capital Humain' => [
                'Département Gestion Administrative du Personnel',
                'Département Développement des Ressources Humaines',
                'Département Formation',
                'Département Recrutement',
                'Département Gestion des Carrières',
                'Département Avantages Sociaux',
            ],
            'Direction Juridique et Assurances' => [
                'Département Affaires Juridiques',
                'Département Contentieux',
                'Département Assurances',
                'Département Gestion des Contrats Juridiques',
            ],
            'Direction de la Transformation Digitale et des Systèmes d’Information' => [
                'Département Systèmes d’Information',
                'Département Développement Informatique',
                'Département Infrastructure et Réseaux',
                'Département Support Informatique',
                'Département Transformation Digitale',
                'Département Sécurité des Systèmes d’Information',
            ],
            'Direction des Investissements' => [
                'Département Études et Planification',
                'Département Travaux d’Investissement',
                'Département Gestion du Patrimoine',
                'Département Suivi des Projets',
                'Département Travaux Remboursables',
            ],
            'Direction de l’Exploitation Eau Potable' => [
                'Département Exploitation Eau Potable',
                'Département Gestion des Réseaux',
                'Département Maintenance',
                'Département Production et Distribution',
                'Département Rendement et Performance',
            ],
            'Direction de l’Exploitation Électricité' => [
                'Département Exploitation Électricité',
                'Département Gestion des Réseaux Électriques',
                'Département Maintenance Électrique',
                'Département Postes et Réseaux',
                'Département Protection et Mesure',
            ],
            'Direction de l’Exploitation Assainissement Liquide' => [
                'Département Exploitation Assainissement',
                'Département Gestion des Réseaux d’Assainissement',
                'Département Stations d’Épuration',
                'Département Maintenance',
                'Département Suivi Environnemental',
            ],
            'Direction de la Gouvernance et de la Gestion des Contrats' => [
                'Département Gouvernance',
                'Département Gestion des Contrats',
                'Département Suivi des Conventions',
                'Département Relations Institutionnelles',
            ],
            'Direction de la Normalisation, Qualité et Performance Technique' => [
                'Département Normalisation',
                'Département Qualité',
                'Département Performance Technique',
                'Département Suivi des Indicateurs',
            ],
            'Direction Préfectorale Agadir Ida-Outanane' => $territorialDeps,
            'Direction Préfectorale Inezgane-Aït Melloul' => $territorialDeps,
            'Direction Provinciale Taroudant' => $territorialDeps,
            'Direction Provinciale Chtouka-Aït Baha' => $territorialDeps,
            'Direction Provinciale Tata' => $territorialDeps,
            'Direction Provinciale Tiznit' => $territorialDeps,
        ];

        $departementMap = [];
        foreach ($departementsByDirection as $dirName => $deps) {
            $dir = $directionMap[$dirName];
            foreach ($deps as $depName) {
                $dep = Departement::firstOrCreate([
                    'nom_departement' => $depName,
                    'direction_id' => $dir->id,
                ]);
                $departementMap[$dirName][$depName] = $dep;
            }
        }

        // 3–4. Explicit provisional mappings: direction => department => division => services.
        $org = [
            'Direction Administrative et Financière' => [
                'Département Comptabilité' => ['Division Comptabilité' => ['Service Comptabilité Générale', 'Service Comptabilité Analytique']],
                'Département Finance et Trésorerie' => ['Division Finance' => ['Service Administration et Finances'], 'Division Trésorerie' => ['Service Trésorerie', 'Service Budget']],
                'Département Contrôle de Gestion' => ['Division Contrôle de Gestion' => ['Service Contrôle de Gestion']],
            ],
            'Direction du Capital Humain' => [
                'Département Gestion Administrative du Personnel' => ['Division Gestion Administrative du Personnel' => ['Service Gestion Administrative du Personnel', 'Service Paie']],
                'Département Développement des Ressources Humaines' => ['Division Développement RH' => ['Service Développement des Compétences']],
                'Département Recrutement' => ['Division Recrutement' => ['Service Recrutement']],
                'Département Formation' => ['Division Formation' => ['Service Formation']],
                'Département Gestion des Carrières' => ['Division Gestion des Carrières' => ['Service Gestion des Carrières']],
            ],
            'Direction des Achats, Moyens Généraux et Logistique' => [
                'Département Achats' => ['Division Achats' => ['Service Achats', 'Service Approvisionnement']],
                'Département Moyens Généraux' => ['Division Moyens Généraux' => ['Service Moyens Généraux', 'Service Parc Automobile']],
                'Département Logistique' => ['Division Logistique' => ['Service Logistique']],
                'Département Gestion des Stocks' => ['Division Gestion des Stocks' => ['Service Gestion des Stocks', 'Service Magasin']],
            ],
            'Direction de la Transformation Digitale et des Systèmes d’Information' => [
                'Département Systèmes d’Information' => ['Division Systèmes d’Information' => ['Service Gestion des Applications']],
                'Département Développement Informatique' => ['Division Développement Informatique' => ['Service Développement Informatique', 'Service Administration des Bases de Données']],
                'Département Infrastructure et Réseaux' => ['Division Infrastructure et Réseaux' => ['Service Infrastructure et Réseaux']],
                'Département Support Informatique' => ['Division Support Informatique' => ['Service Maintenance Informatique', 'Service Support Informatique']],
                'Département Transformation Digitale' => ['Division Développement et Digitalisation' => ['Service Transformation Digitale']],
                'Département Sécurité des Systèmes d’Information' => ['Division Sécurité Informatique' => ['Service Sécurité Informatique']],
            ],
            'Direction des Investissements' => [
                'Département Études et Planification' => ['Division Études et Planification' => ['Service Études Techniques', 'Service Planification']],
                'Département Travaux d’Investissement' => ['Division Travaux' => ['Service Suivi des Travaux']],
                'Département Gestion du Patrimoine' => ['Division Gestion du Patrimoine' => ['Service Gestion du Patrimoine', 'Service Gestion des Immobilisations']],
                'Département Suivi des Projets' => ['Division Suivi des Projets' => ['Service Gestion des Projets']],
            ],
            'Direction Clientèle' => [
                'Département Commercial' => ['Division Commerciale' => ['Service Gestion des Clients', 'Service Relation Clientèle']],
                'Département Grands Comptes' => ['Division Grands Comptes' => ['Service Grands Comptes']],
                'Département Clients Particuliers' => ['Division Clients Particuliers' => ['Service Clients Particuliers']],
                'Département Comptage et Fraudes' => ['Division Comptage et Fraudes' => ['Service Comptage', 'Service Lutte contre la Fraude']],
                'Département Développement Commercial' => ['Division Développement Commercial' => []],
            ],
            'Direction Juridique et Assurances' => [
                'Département Affaires Juridiques' => ['Division Affaires Juridiques' => ['Service Affaires Juridiques']],
                'Département Contentieux' => ['Division Contentieux' => ['Service Contentieux']],
                'Département Assurances' => ['Division Assurances' => ['Service Assurances']],
            ],
            'Direction du Contrôle Permanent' => [
                'Département Contrôle Interne' => ['Division Contrôle Interne' => ['Service Contrôle Interne', 'Service Audit']],
                'Département Gestion des Risques' => ['Division Gestion des Risques' => []],
            ],
            'Direction de la Normalisation, Qualité et Performance Technique' => [
                'Département Qualité' => ['Division Qualité' => ['Service Qualité']],
                'Département Normalisation' => ['Division Normalisation' => ['Service Normalisation']],
                'Département Performance Technique' => ['Division Performance Technique' => ['Service Performance']],
            ],
            'Direction de l’Exploitation Eau Potable' => [
                'Département Exploitation Eau Potable' => ['Division Exploitation Eau Potable' => ['Service Exploitation Eau Potable']],
                'Département Gestion des Réseaux' => ['Division Gestion des Réseaux' => ['Service Maintenance des Réseaux']],
                'Département Maintenance' => ['Division Maintenance' => ['Service Maintenance des Équipements']],
                'Département Production et Distribution' => ['Division Production et Distribution' => ['Service Production d’Eau', 'Service Distribution d’Eau', 'Service Stations de Pompage']],
            ],
            'Direction de l’Exploitation Électricité' => [
                'Département Gestion des Réseaux Électriques' => ['Division Exploitation Électricité' => ['Service Exploitation Électricité', 'Service Réseaux Électriques', 'Service Postes Électriques']],
            ],
            'Direction de l’Exploitation Assainissement Liquide' => [
                'Département Exploitation Assainissement' => ['Division Exploitation Assainissement' => ['Service Exploitation Assainissement', 'Service Sécurité et Environnement']],
                'Département Stations d’Épuration' => ['Division Stations d’Épuration' => ['Service Stations d’Épuration']],
            ],
            'Direction Préfectorale Agadir Ida-Outanane' => [
                'Département Études et Travaux' => ['Division Études et Travaux Eau Potable' => ['Service Exploitation Territoriale'], 'Division Études et Travaux Électricité' => [], 'Division Études et Travaux Assainissement' => []],
            ],
        ];

        foreach ($org as $directionName => $departments) {
            foreach ($departments as $departmentName => $divisionDefinitions) {
                $parent = $departementMap[$directionName][$departmentName] ?? null;
                if (!$parent) {
                    $this->command?->warn("Département parent absent dans le mapping provisoire : {$directionName} / {$departmentName}");
                    continue;
                }
                foreach ($divisionDefinitions as $divisionName => $serviceNames) {
                    $existing = Division::where('nom_division', $divisionName)->get();
                    $division = $existing->firstWhere('departement_id', $parent->id);
                    if (!$division && $existing->isNotEmpty()) {
                        $parents = $existing->pluck('departement_id')->implode(', ');
                        $this->command?->warn("Division '{$divisionName}' conservée sans modification (parent(s) existant(s): {$parents}; parent attendu: {$parent->id}). Vérifier le mapping avant correction.");
                        continue;
                    }
                    $division ??= Division::create(['nom_division' => $divisionName, 'departement_id' => $parent->id]);
                    foreach ($serviceNames as $serviceName) {
                        $existingServices = Service::where('nom_service', $serviceName)->get();
                        $service = $existingServices->firstWhere('division_id', $division->id);
                        if (!$service && $existingServices->isNotEmpty()) {
                            $parents = $existingServices->pluck('division_id')->implode(', ');
                            $this->command?->warn("Service '{$serviceName}' conservé sans modification (parent(s) existant(s): {$parents}; parent attendu: {$division->id}). Vérifier le mapping avant correction.");
                            continue;
                        }
                        $service ??= Service::create(['nom_service' => $serviceName, 'division_id' => $division->id]);
                    }
                }
            }
        }

        // 5. Fonctions
        $fonctions = [
            'Directeur Général', 'Directeur Général Adjoint', 'Directeur', 'Directeur Provincial', 'Directeur Préfectoral',
            'Directeur Adjoint', 'Chef de Département', 'Chef de Division', 'Chef de Service', 'Responsable',
            'Responsable d’Équipe', 'Coordinateur', 'Chef de Projet',
            'Ingénieur d’État', 'Ingénieur', 'Ingénieur Informatique', 'Ingénieur Réseaux et Télécommunications',
            'Ingénieur Systèmes d’Information', 'Ingénieur Électricité', 'Ingénieur Électromécanique',
            'Ingénieur Hydraulique', 'Ingénieur Génie Civil', 'Ingénieur Travaux', 'Ingénieur Exploitation',
            'Ingénieur Qualité', 'Ingénieur Environnement', 'Cadre Administratif', 'Cadre Financier',
            'Cadre Commercial', 'Cadre Juridique', 'Cadre RH', 'Cadre Technique',
            'Technicien Spécialisé', 'Technicien', 'Technicien Informatique', 'Technicien Support Informatique',
            'Technicien Réseaux', 'Technicien Maintenance', 'Technicien Électricité', 'Technicien Électromécanique',
            'Technicien Hydraulique', 'Technicien Génie Civil', 'Technicien Exploitation', 'Technicien Assainissement',
            'Technicien Eau Potable', 'Technicien Comptable', 'Technicien en Gestion', 'Technicien Assistant Administratif',
            'Administrateur', 'Administrateur du Personnel', 'Comptable', 'Gestionnaire', 'Gestionnaire de Stock',
            'Gestionnaire du Patrimoine', 'Gestionnaire des Immobilisations', 'Assistant Administratif', 'Secrétaire',
            'Agent Administratif', 'Chargé des Achats', 'Chargé de Logistique', 'Chargé de Clientèle',
            'Chargé de Communication', 'Chargé des Ressources Humaines', 'Chargé d’Études', 'Chargé de Suivi',
            'Agent de Maîtrise', 'Agent d’Exécution', 'Agent Technique', 'Agent d’Exploitation', 'Agent de Maintenance',
            'Agent de Réseau', 'Agent de Comptage', 'Agent de Magasin', 'Magasinier', 'Électricien',
            'Électromécanicien', 'Plombier', 'Conducteur', 'Chauffeur', 'Ouvrier', 'Gardien', 'Opérateur',
            'Technicien de Terrain',
        ];

        foreach ($fonctions as $fnName) {
            Fonction::firstOrCreate(['nom_fonction' => $fnName]);
        }
    }
}
