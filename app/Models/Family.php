<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Family extends Model
{
    protected $fillable = ['nom_famille', 'description', 'statut'];

    public function materiels(): HasMany
    {
        return $this->hasMany(Materiel::class);
    }
}
