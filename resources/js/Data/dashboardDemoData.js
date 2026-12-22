// Données de démonstration clairement séparées des données réelles de la base de données.
// À remplacer par les props Inertia provenant des contrôleurs Laravel lors de l'intégration backend.

export const DEMO_STATS = [
    {
        id: 'total-assets',
        title: 'Total des immobilisations',
        value: '4 826',
        indicator: '+3,4 % ce trimestre',
        color: 'blue',
    },
    {
        id: 'assigned-assets',
        title: 'Immobilisations affectées',
        value: '3 914',
        indicator: '81,1 % du parc actif',
        color: 'green',
    },
    {
        id: 'stock-assets',
        title: 'Immobilisations en stock',
        value: '724',
        indicator: '15,0 % disponibles',
        color: 'blue',
    },
    {
        id: 'maintenance-assets',
        title: 'Immobilisations en maintenance',
        value: '188',
        indicator: '3,9 % en intervention',
        color: 'yellow',
    },
    {
        id: 'total-employees',
        title: 'Nombre total des employés',
        value: '1 245',
        indicator: 'Répartis sur 6 provinces',
        color: 'green',
    },
    {
        id: 'total-directions',
        title: 'Nombre total des directions',
        value: '14',
        indicator: 'Directions & pôles régionaux',
        color: 'blue',
    },
];

export const DEMO_FAMILY_DISTRIBUTION = [
    { label: 'Matériel informatique', count: 1640, percent: 34, color: '#11508F' },
    { label: 'Véhicules & engins', count: 965, percent: 20, color: '#57B24A' },
    { label: 'Équipements hydrauliques', count: 820, percent: 17, color: '#FAB61E' },
    { label: 'Mobilier de bureau', count: 772, percent: 16, color: '#3b76b3' },
    { label: 'Matériel électrique', count: 629, percent: 13, color: '#7cc671' },
];

export const DEMO_DIRECTION_DISTRIBUTION = [
    { label: 'Direction Exploitation Eau', count: 1120 },
    { label: 'Direction Exploitation Électricité', count: 980 },
    { label: 'Direction Support & Logistique', count: 745 },
    { label: 'Direction Systèmes d\'Information', count: 690 },
    { label: 'Direction Provinciale Agadir-Ida-Outanane', count: 685 },
    { label: 'Direction Provinciale Taroudant', count: 606 },
];

export const DEMO_ASSIGNMENT_TREND = [
    { month: 'Juil', count: 142 },
    { month: 'Août', count: 118 },
    { month: 'Sept', count: 186 },
    { month: 'Oct', count: 214 },
    { month: 'Nov', count: 195 },
    { month: 'Déc', count: 248 },
];

export const DEMO_ASSET_HEALTH = [
    { label: 'Bon état / Opérationnel', count: 3860, percent: 80, color: '#57B24A' },
    { label: 'En maintenance / Révision', count: 579, percent: 12, color: '#FAB61E' },
    { label: 'À réformer / Fin de vie', count: 387, percent: 8, color: '#11508F' },
];

export const DEMO_RECENT_ACTIVITIES = [
    {
        id: 1,
        utilisateur: 'Khadija EL MANSOURI',
        action: 'Nouvelle immobilisation enregistrée',
        immobilisation: 'Station de pompage Grundfos CR-45',
        date: '20/12/2026 10:42',
        statut: 'valide',
        statutLabel: 'Validé',
    },
    {
        id: 2,
        utilisateur: 'Youssef BENJELLOUN',
        action: 'Affectation créée',
        immobilisation: 'PC Portable Dell Latitude 5540',
        date: '20/12/2026 09:15',
        statut: 'affecte',
        statutLabel: 'Affecté',
    },
    {
        id: 3,
        utilisateur: 'Rachid AIT BRAHIM',
        action: 'Matériel restitué',
        immobilisation: 'Véhicule utilitaire Renault Kangoo',
        date: '19/12/2026 16:50',
        statut: 'restitue',
        statutLabel: 'Restitué',
    },
    {
        id: 4,
        utilisateur: 'Salma CHRAIBI',
        action: 'Immobilisation transférée',
        immobilisation: 'Groupe électrogène Caterpillar 150kVA',
        date: '19/12/2026 14:20',
        statut: 'transfere',
        statutLabel: 'Transféré',
    },
    {
        id: 5,
        utilisateur: 'Omar TAZI',
        action: 'Informations d\'un employé modifiées',
        immobilisation: 'Dossier Matricule SRM-2314',
        date: '19/12/2026 11:05',
        statut: 'modifie',
        statutLabel: 'Modifié',
    },
];

export const DEMO_RECENT_ASSIGNMENTS = [
    {
        id: 1,
        reference: 'AFF-2026-0894',
        employe: 'Nadia EL FASSI',
        materiel: 'PC Portable Dell Latitude 5540',
        direction: 'Direction Systèmes d\'Information',
        date: '20/12/2026',
        statut: 'affecte',
        statutLabel: 'Affecté',
    },
    {
        id: 2,
        reference: 'AFF-2026-0893',
        employe: 'Hassan OUJDI',
        materiel: 'Multimètre numérique Fluke 87V',
        direction: 'Direction Exploitation Électricité',
        date: '19/12/2026',
        statut: 'affecte',
        statutLabel: 'Affecté',
    },
    {
        id: 3,
        reference: 'AFF-2026-0892',
        employe: 'Amina BERRADA',
        materiel: 'Imprimante multifonction HP LaserJet',
        direction: 'Direction Provinciale Taroudant',
        date: '19/12/2026',
        statut: 'en_attente',
        statutLabel: 'En attente',
    },
    {
        id: 4,
        reference: 'AFF-2026-0891',
        employe: 'Karim ZIANI',
        materiel: 'Détecteur de fuite acoustique',
        direction: 'Direction Exploitation Eau',
        date: '18/12/2026',
        statut: 'affecte',
        statutLabel: 'Affecté',
    },
    {
        id: 5,
        reference: 'AFF-2026-0890',
        employe: 'Fatima Zahra ALAOUI',
        materiel: 'Tablette durcie Panasonic Toughpad',
        direction: 'Direction Provinciale Tiznit',
        date: '18/12/2026',
        statut: 'valide',
        statutLabel: 'Validé',
    },
];
