<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class InventaireDetail extends Model
{
    protected $fillable = [
        'inventaire_id',
        'immobilisation_id',
        'statut_constate',
        'date_verification',
        'verifie_par',
        'observations',
    ];

    protected function casts(): array
    {
        return [
            'date_verification' => 'datetime',
        ];
    }

    public function inventaire(): BelongsTo
    {
        return $this->belongsTo(Inventaire::class);
    }

    public function immobilisation(): BelongsTo
    {
        return $this->belongsTo(Immobilisation::class);
    }
}
