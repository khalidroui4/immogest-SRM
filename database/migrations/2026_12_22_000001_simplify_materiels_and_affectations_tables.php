<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('materiels', function (Blueprint $table) {
            $table->unsignedInteger('quantite')->default(0)->after('caracteristiques');
        });

        Schema::table('affectations', function (Blueprint $table) {
            $table->string('affectateur')->nullable()->after('created_by');
            $table->string('responsable_hierarchique')->nullable()->after('affectateur');
            $table->string('responsable_repartition')->nullable()->after('responsable_hierarchique');
        });
    }

    public function down(): void
    {
        Schema::table('affectations', function (Blueprint $table) {
            $table->dropColumn(['affectateur', 'responsable_hierarchique', 'responsable_repartition']);
        });

        Schema::table('materiels', function (Blueprint $table) {
            $table->dropColumn('quantite');
        });
    }
};
