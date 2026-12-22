<?php

namespace App\Services;

use App\Models\Affectation;
use App\Models\AffectationDetail;
use App\Models\AuditLog;
use App\Models\Immobilisation;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class AffectationService
{
    /**
     * Create an assignment with one or multiple available immobilisations inside a transaction.
     *
     * @param  array<int, int>  $immobilisationIds
     */
    public function createAffectation(array $data, array $immobilisationIds, int $createdBy): Affectation
    {
        return DB::transaction(function () use ($data, $immobilisationIds, $createdBy) {
            $assets = Immobilisation::whereIn('id', $immobilisationIds)->lockForUpdate()->get();

            if ($assets->count() !== count($immobilisationIds)) {
                throw new RuntimeException('Une ou plusieurs immobilisations sont introuvables.');
            }

            foreach ($assets as $asset) {
                if ($asset->statut !== 'en_stock') {
                    throw new RuntimeException("L'immobilisation {$asset->numero_inventaire} n'est pas disponible en stock.");
                }
            }

            $affectation = Affectation::create([
                'reference_affectation' => $data['reference_affectation'],
                'employee_id' => $data['employee_id'],
                'date_affectation' => $data['date_affectation'],
                'statut' => 'en_attente',
                'created_by' => $createdBy,
                'affectateur' => $data['affectateur'] ?? null,
                'responsable_hierarchique' => $data['responsable_hierarchique'] ?? null,
                'responsable_repartition' => $data['responsable_repartition'] ?? null,
                'observations' => $data['observations'] ?? null,
            ]);

            foreach ($assets as $asset) {
                AffectationDetail::create([
                    'affectation_id' => $affectation->id,
                    'immobilisation_id' => $asset->id,
                    'etat_remise' => $asset->etat,
                ]);

                $asset->update(['statut' => 'affecte']);
            }

            AuditLog::create([
                'user_id' => $createdBy,
                'action' => 'affectation.created',
                'model_type' => Affectation::class,
                'model_id' => $affectation->id,
                'new_values' => [
                    'reference' => $affectation->reference_affectation,
                    'employee_id' => $affectation->employee_id,
                    'immobilisation_ids' => $immobilisationIds,
                ],
            ]);

            return $affectation;
        });
    }
}
