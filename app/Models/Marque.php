<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Marque extends Model
{
    protected $fillable = ['nom_marque', 'family_id', 'description'];

    public function family(): BelongsTo
    {
        return $this->belongsTo(Family::class);
    }

    public function modeles(): HasMany
    {
        return $this->hasMany(Modele::class);
    }

    public function materiels(): HasMany
    {
        return $this->hasMany(Materiel::class);
    }
}
