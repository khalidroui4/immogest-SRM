<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('families', function (Blueprint $table) {
            $table->id();
            $table->string('nom_famille')->unique();
            $table->text('description')->nullable();
            $table->string('statut')->default('actif')->index();
            $table->timestamps();
        });

        Schema::create('marques', function (Blueprint $table) {
            $table->id();
            $table->string('nom_marque')->unique();
            $table->text('description')->nullable();
            $table->timestamps();
        });

        Schema::create('modeles', function (Blueprint $table) {
            $table->id();
            $table->string('nom_modele');
            $table->foreignId('marque_id')->constrained('marques')->cascadeOnDelete();
            $table->timestamps();

            $table->unique(['marque_id', 'nom_modele']);
        });

        Schema::create('materiels', function (Blueprint $table) {
            $table->id();
            $table->string('designation');
            $table->foreignId('family_id')->constrained('families')->restrictOnDelete();
            $table->foreignId('marque_id')->nullable()->constrained('marques')->nullOnDelete();
            $table->foreignId('modele_id')->nullable()->constrained('modeles')->nullOnDelete();
            $table->text('caracteristiques')->nullable();
            $table->text('description')->nullable();
            $table->string('statut')->default('actif')->index();
            $table->timestamps();

            $table->index('designation');
        });

        Schema::create('immobilisations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('materiel_id')->constrained('materiels')->restrictOnDelete();
            $table->string('numero_inventaire')->unique();
            $table->string('numero_serie')->nullable()->index();
            $table->date('date_acquisition')->nullable();
            $table->decimal('valeur_acquisition', 12, 2)->nullable();
            $table->string('etat')->default('bon')->index();
            $table->string('statut')->default('en_stock')->index();
            $table->foreignId('site_id')->nullable()->constrained('sites')->nullOnDelete();
            $table->string('emplacement')->nullable();
            $table->text('observations')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('immobilisations');
        Schema::dropIfExists('materiels');
        Schema::dropIfExists('modeles');
        Schema::dropIfExists('marques');
        Schema::dropIfExists('families');
    }
};
