<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Site extends Model
{
    protected $fillable = [
        'nom_site',
        'code_site',
        'province_id',
        'adresse',
        'latitude',
        'longitude',
        'description',
    ];

    public function province(): BelongsTo
    {
        return $this->belongsTo(Province::class);
    }

    public function employees(): HasMany
    {
        return $this->hasMany(Employee::class);
    }

    public function immobilisations(): HasMany
    {
        return $this->hasMany(Immobilisation::class);
    }

    public function directions(): BelongsToMany
    {
        return $this->belongsToMany(Direction::class);
    }
}
