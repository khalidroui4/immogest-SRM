<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('affectation_details', function (Blueprint $table) {
            $table->dropForeign(['immobilisation_id']);
            $table->foreign('immobilisation_id')
                ->references('id')
                ->on('immobilisations')
                ->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('affectation_details', function (Blueprint $table) {
            $table->dropForeign(['immobilisation_id']);
            $table->foreign('immobilisation_id')
                ->references('id')
                ->on('immobilisations')
                ->restrictOnDelete();
        });
    }
};
