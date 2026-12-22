<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Marque extends Model
{
    protected $fillable = ['nom_marque', 'description'];

    public function modeles(): HasMany
    {
        return $this->hasMany(Modele::class);
    }

    public function materiels(): HasMany
    {
        return $this->hasMany(Materiel::class);
    }
}
