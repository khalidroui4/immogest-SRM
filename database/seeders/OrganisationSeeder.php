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

        $firstDepartement = null;
        foreach ($departementsByDirection as $dirName => $deps) {
            $dir = $directionMap[$dirName];
            foreach ($deps as $depName) {
                $dep = Departement::firstOrCreate([
                    'nom_departement' => $depName,
                    'direction_id' => $dir->id,
                ]);
                $firstDepartement ??= $dep;
            }
        }

        // 3. Divisions
        $divisions = [
            'Division Comptabilité', 'Division Finance', 'Division Trésorerie', 'Division Contrôle de Gestion',
            'Division Gestion Administrative du Personnel', 'Division Développement RH', 'Division Recrutement',
            'Division Formation', 'Division Gestion des Carrières', 'Division Achats', 'Division Moyens Généraux',
            'Division Logistique', 'Division Gestion des Stocks', 'Division Développement et Digitalisation',
            'Division Systèmes d’Information', 'Division Infrastructure et Réseaux', 'Division Support Informatique',
            'Division Développement Informatique', 'Division Sécurité Informatique', 'Division Gestion du Patrimoine',
            'Division Études et Planification', 'Division Travaux', 'Division Suivi des Projets',
            'Division Commerciale', 'Division Grands Comptes', 'Division Clients Particuliers',
            'Division Comptage et Fraudes', 'Division Développement Commercial', 'Division Affaires Juridiques',
            'Division Assurances', 'Division Contentieux', 'Division Contrôle Interne', 'Division Gestion des Risques',
            'Division Qualité', 'Division Normalisation', 'Division Performance Technique',
            'Division Exploitation Eau Potable', 'Division Exploitation Électricité', 'Division Exploitation Assainissement',
            'Division Maintenance', 'Division Gestion des Réseaux', 'Division Production et Distribution',
            'Division Stations d’Épuration', 'Division Études et Travaux Eau Potable',
            'Division Études et Travaux Électricité', 'Division Études et Travaux Assainissement',
        ];

        $firstDivision = null;
        foreach ($divisions as $divName) {
            $div = Division::firstOrCreate([
                'nom_division' => $divName,
            ], [
                'departement_id' => $firstDepartement->id,
            ]);
            $firstDivision ??= $div;
        }

        // 4. Services
        $services = [
            'Service Comptabilité Générale', 'Service Comptabilité Analytique', 'Service Trésorerie', 'Service Budget',
            'Service Contrôle de Gestion', 'Service Gestion Administrative du Personnel', 'Service Paie',
            'Service Recrutement', 'Service Formation', 'Service Développement des Compétences',
            'Service Gestion des Carrières', 'Service Achats', 'Service Approvisionnement', 'Service Gestion des Stocks',
            'Service Magasin', 'Service Gestion des Immobilisations', 'Service Moyens Généraux', 'Service Parc Automobile',
            'Service Logistique', 'Service Maintenance Informatique', 'Service Support Informatique',
            'Service Développement Informatique', 'Service Administration des Bases de Données',
            'Service Infrastructure et Réseaux', 'Service Sécurité Informatique', 'Service Gestion des Applications',
            'Service Transformation Digitale', 'Service Gestion du Patrimoine', 'Service Études Techniques',
            'Service Planification', 'Service Suivi des Travaux', 'Service Gestion des Projets',
            'Service Gestion des Clients', 'Service Relation Clientèle', 'Service Grands Comptes',
            'Service Clients Particuliers', 'Service Comptage', 'Service Lutte contre la Fraude',
            'Service Affaires Juridiques', 'Service Contentieux', 'Service Assurances', 'Service Contrôle Interne',
            'Service Audit', 'Service Qualité', 'Service Normalisation', 'Service Performance',
            'Service Exploitation Eau Potable', 'Service Exploitation Électricité', 'Service Exploitation Assainissement',
            'Service Maintenance des Réseaux', 'Service Maintenance des Équipements', 'Service Production d’Eau',
            'Service Distribution d’Eau', 'Service Réseaux Électriques', 'Service Postes Électriques',
            'Service Stations de Pompage', 'Service Stations d’Épuration', 'Service Sécurité et Environnement',
            'Service Administration et Finances', 'Service Exploitation Territoriale',
        ];

        foreach ($services as $srvName) {
            Service::firstOrCreate([
                'nom_service' => $srvName,
            ], [
                'division_id' => $firstDivision->id,
            ]);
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
