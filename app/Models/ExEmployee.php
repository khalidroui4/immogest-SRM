<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ExEmployee extends Model
{
    protected $fillable = [
        'matricule',
        'nom',
        'prenom',
        'direction',
        'departement',
        'division',
        'service',
        'fonction',
        'province',
        'site',
        'email',
        'telephone',
        'statut',
        'archived_at',
    ];

    protected function casts(): array
    {
        return [
            'archived_at' => 'datetime',
        ];
    }
}
