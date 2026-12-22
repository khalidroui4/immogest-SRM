<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('affectations', function (Blueprint $table) {
            $table->id();
            $table->string('reference_affectation')->unique();
            $table->foreignId('employee_id')->constrained('employees')->restrictOnDelete();
            $table->date('date_affectation');
            $table->string('statut')->default('en_attente')->index();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('observations')->nullable();
            $table->timestamps();
        });

        Schema::create('affectation_details', function (Blueprint $table) {
            $table->id();
            $table->foreignId('affectation_id')->constrained('affectations')->cascadeOnDelete();
            $table->foreignId('immobilisation_id')->constrained('immobilisations')->restrictOnDelete();
            $table->string('etat_remise')->default('bon');
            $table->text('observations')->nullable();
            $table->timestamps();

            $table->unique(['affectation_id', 'immobilisation_id']);
        });

        Schema::create('validations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('affectation_id')->constrained('affectations')->cascadeOnDelete();
            $table->foreignId('validateur_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('type_validation'); // hierarchique, repartition, beneficiaire
            $table->string('statut')->default('en_attente')->index();
            $table->text('commentaire')->nullable();
            $table->timestamp('date_validation')->nullable();
            $table->timestamps();
        });

        Schema::create('mouvements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('immobilisation_id')->constrained('immobilisations')->cascadeOnDelete();
            $table->string('type_mouvement')->index(); // transfert, restitution, changement_site, changement_direction
            $table->foreignId('from_employee_id')->nullable()->constrained('employees')->nullOnDelete();
            $table->foreignId('to_employee_id')->nullable()->constrained('employees')->nullOnDelete();
            $table->foreignId('from_site_id')->nullable()->constrained('sites')->nullOnDelete();
            $table->foreignId('to_site_id')->nullable()->constrained('sites')->nullOnDelete();
            $table->date('date_mouvement');
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->text('observations')->nullable();
            $table->timestamps();
        });

        Schema::create('maintenances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('immobilisation_id')->constrained('immobilisations')->cascadeOnDelete();
            $table->string('type_maintenance')->default('corrective'); // preventive, corrective
            $table->text('description_panne');
            $table->date('date_demande');
            $table->date('date_intervention')->nullable();
            $table->date('date_cloture')->nullable();
            $table->decimal('cout', 12, 2)->nullable();
            $table->string('statut')->default('en_attente')->index();
            $table->text('observations')->nullable();
            $table->timestamps();
        });

        Schema::create('inventaires', function (Blueprint $table) {
            $table->id();
            $table->string('reference_inventaire')->unique();
            $table->string('titre');
            $table->date('date_debut');
            $table->date('date_fin')->nullable();
            $table->foreignId('site_id')->nullable()->constrained('sites')->nullOnDelete();
            $table->foreignId('responsable_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('statut')->default('en_cours')->index();
            $table->text('observations')->nullable();
            $table->timestamps();
        });

        Schema::create('inventaire_details', function (Blueprint $table) {
            $table->id();
            $table->foreignId('inventaire_id')->constrained('inventaires')->cascadeOnDelete();
            $table->foreignId('immobilisation_id')->constrained('immobilisations')->cascadeOnDelete();
            $table->string('statut_constate')->default('present'); // present, manquant, endommage
            $table->timestamp('date_verification')->nullable();
            $table->foreignId('verifie_par')->nullable()->constrained('users')->nullOnDelete();
            $table->text('observations')->nullable();
            $table->timestamps();

            $table->unique(['inventaire_id', 'immobilisation_id']);
        });

        Schema::create('documents', function (Blueprint $table) {
            $table->id();
            $table->string('type_document')->index(); // affectation, restitution, transfert, acquisition, autre
            $table->string('titre');
            $table->string('chemin_fichier');
            $table->nullableMorphs('documentable');
            $table->foreignId('uploaded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('action')->index();
            $table->string('model_type')->nullable();
            $table->unsignedBigInteger('model_id')->nullable();
            $table->json('old_values')->nullable();
            $table->json('new_values')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->timestamps();

            $table->index(['model_type', 'model_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('audit_logs');
        Schema::dropIfExists('documents');
        Schema::dropIfExists('inventaire_details');
        Schema::dropIfExists('inventaires');
        Schema::dropIfExists('maintenances');
        Schema::dropIfExists('mouvements');
        Schema::dropIfExists('validations');
        Schema::dropIfExists('affectation_details');
        Schema::dropIfExists('affectations');
    }
};
