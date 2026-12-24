<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Modele extends Model
{
    protected $fillable = ['nom_modele', 'marque_id', 'caracteristiques'];

    public function family(): BelongsTo
    {
        return $this->belongsTo(Family::class);
    }

    public function marque(): BelongsTo
    {
        return $this->belongsTo(Marque::class);
    }

    public function materiels(): HasMany
    {
        return $this->hasMany(Materiel::class);
    }
}
