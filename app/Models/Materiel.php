<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Materiel extends Model
{
    protected $fillable = [
        'designation',
        'family_id',
        'marque_id',
        'modele_id',
        'caracteristiques',
        'quantite',
        'description',
        'statut',
    ];

    public function family(): BelongsTo
    {
        return $this->belongsTo(Family::class);
    }

    public function marque(): BelongsTo
    {
        return $this->belongsTo(Marque::class);
    }

    public function modele(): BelongsTo
    {
        return $this->belongsTo(Modele::class);
    }

    public function immobilisations(): HasMany
    {
        return $this->hasMany(Immobilisation::class);
    }
}
