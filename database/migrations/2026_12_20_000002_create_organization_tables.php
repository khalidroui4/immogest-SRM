<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('provinces', function (Blueprint $table) {
            $table->id();
            $table->string('nom_province')->unique();
            $table->timestamps();
        });

        Schema::create('sites', function (Blueprint $table) {
            $table->id();
            $table->string('nom_site');
            $table->string('code_site')->unique()->nullable();
            $table->foreignId('province_id')->constrained('provinces')->cascadeOnDelete();
            $table->string('adresse')->nullable();
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->text('description')->nullable();
            $table->timestamps();
        });

        Schema::create('directions', function (Blueprint $table) {
            $table->id();
            $table->string('nom_direction')->unique();
            $table->text('description')->nullable();
            $table->timestamps();
        });

        Schema::create('departements', function (Blueprint $table) {
            $table->id();
            $table->string('nom_departement');
            $table->foreignId('direction_id')->constrained('directions')->cascadeOnDelete();
            $table->text('description')->nullable();
            $table->timestamps();
        });

        Schema::create('divisions', function (Blueprint $table) {
            $table->id();
            $table->string('nom_division');
            $table->foreignId('departement_id')->constrained('departements')->cascadeOnDelete();
            $table->text('description')->nullable();
            $table->timestamps();
        });

        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('nom_service');
            $table->foreignId('division_id')->constrained('divisions')->cascadeOnDelete();
            $table->text('description')->nullable();
            $table->timestamps();
        });

        Schema::create('fonctions', function (Blueprint $table) {
            $table->id();
            $table->string('nom_fonction')->unique();
            $table->text('description')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('fonctions');
        Schema::dropIfExists('services');
        Schema::dropIfExists('divisions');
        Schema::dropIfExists('departements');
        Schema::dropIfExists('directions');
        Schema::dropIfExists('sites');
        Schema::dropIfExists('provinces');
    }
};
