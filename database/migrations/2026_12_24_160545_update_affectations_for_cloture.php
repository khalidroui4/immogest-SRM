<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('affectations', function (Blueprint $table) {
            if (!Schema::hasColumn('affectations', 'cloture')) {
                $table->boolean('cloture')->default(false)->after('date_affectation');
            }
            if (!Schema::hasColumn('affectations', 'date_cloture')) {
                $table->date('date_cloture')->nullable()->after('cloture');
            }
            if (Schema::hasColumn('affectations', 'observations')) {
                $table->dropColumn('observations');
            }
        });
    }

    public function down(): void
    {
        Schema::table('affectations', function (Blueprint $table) {
            $table->dropColumn(['cloture', 'date_cloture']);
            $table->text('observations')->nullable();
        });
    }
};
