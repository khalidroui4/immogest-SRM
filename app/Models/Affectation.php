<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class Affectation extends Model
{
    protected $fillable = [
        'reference_affectation',
        'employee_id',
        'date_affectation',
        'cloture',
        'date_cloture',
        'statut',
        'created_by',
        'affectateur',
        'responsable_hierarchique',
        'responsable_repartition',
    ];

    protected function casts(): array
    {
        return [
            'date_affectation' => 'date',
            'date_cloture' => 'date',
            'cloture' => 'boolean',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function details(): HasMany
    {
        return $this->hasMany(AffectationDetail::class);
    }

    public function validations(): HasMany
    {
        return $this->hasMany(Validation::class);
    }

    public function documents(): MorphMany
    {
        return $this->morphMany(Document::class, 'documentable');
    }
}
