<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ex_employees', function (Blueprint $table) {
            $table->id();
            $table->string('matricule')->nullable();
            $table->string('nom')->nullable();
            $table->string('prenom')->nullable();
            $table->string('direction')->nullable();
            $table->string('departement')->nullable();
            $table->string('division')->nullable();
            $table->string('service')->nullable();
            $table->string('fonction')->nullable();
            $table->string('province')->nullable();
            $table->string('site')->nullable();
            $table->string('email')->nullable();
            $table->string('telephone')->nullable();
            $table->string('statut')->default('inactif');
            $table->timestamp('archived_at')->useCurrent();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ex_employees');
    }
};
