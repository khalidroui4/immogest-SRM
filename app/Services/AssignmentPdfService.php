<?php

namespace App\Services;

use App\Models\Affectation;
use Barryvdh\DomPDF\Facade\Pdf;
use Barryvdh\DomPDF\PDF as DomPdfInstance;

class AssignmentPdfService
{
    /**
     * Load all required relationships and generate the DomPDF instance
     * for the official Fiche d'affectation.
     */
    public function generate(Affectation $affectation): DomPdfInstance
    {
        $affectation->loadMissing([
            'employee.service',
            'employee.direction',
            'details.immobilisation.materiel.marque',
            'details.immobilisation.materiel.modele',
            'validations.validateur',
        ]);

        return Pdf::loadView('pdf.fiche_affectation', [
            'affectation' => $affectation,
        ])->setPaper('a4', 'portrait');
    }

    /**
     * Build a descriptive filename: Fiche_Affectation_{MATRICULE}_{REFERENCE}.pdf
     */
    public function filename(Affectation $affectation): string
    {
        $matricule = preg_replace('/[^A-Za-z0-9\-]/', '', $affectation->employee?->matricule ?? 'EMP');
        $reference = preg_replace('/[^A-Za-z0-9\-]/', '', $affectation->reference_affectation ?? 'AFF');

        return "Fiche_Affectation_{$matricule}_{$reference}.pdf";
    }
}
