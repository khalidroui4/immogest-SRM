<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('marques', function (Blueprint $table) {
            $table->foreignId('family_id')->nullable()->after('id')->constrained('families')->nullOnDelete();
        });

        Schema::table('modeles', function (Blueprint $table) {
            $table->foreignId('family_id')->nullable()->after('marque_id')->constrained('families')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('marques', function (Blueprint $table) {
            $table->dropConstrainedForeignId('family_id');
        });

        Schema::table('modeles', function (Blueprint $table) {
            $table->dropConstrainedForeignId('family_id');
        });
    }
};
