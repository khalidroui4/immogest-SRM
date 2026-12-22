<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Maintenance extends Model
{
    protected $fillable = [
        'immobilisation_id',
        'type_maintenance',
        'description_panne',
        'date_demande',
        'date_intervention',
        'date_cloture',
        'cout',
        'statut',
        'observations',
    ];

    protected function casts(): array
    {
        return [
            'date_demande' => 'date',
            'date_intervention' => 'date',
            'date_cloture' => 'date',
            'cout' => 'decimal:2',
        ];
    }

    public function immobilisation(): BelongsTo
    {
        return $this->belongsTo(Immobilisation::class);
    }
}
