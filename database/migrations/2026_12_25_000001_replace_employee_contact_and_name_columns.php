<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('employees')) {
            if (Schema::hasColumn('employees', 'nom') && Schema::hasColumn('employees', 'prenom')) {
                $seen = [];
                foreach (DB::table('employees')->get(['id', 'nom', 'prenom']) as $employee) {
                    $fullName = trim($employee->nom.' '.$employee->prenom);
                    $key = mb_strtolower($fullName);
                    if (isset($seen[$key])) {
                        throw new \RuntimeException("Migration annulée : les employés {$seen[$key]} et {$employee->id} produiraient le même nom complet.");
                    }
                    $seen[$key] = $employee->id;
                }
            }

            if (!Schema::hasColumn('employees', 'nom_complet')) {
                Schema::table('employees', function (Blueprint $table) {
                    $table->string('nom_complet', 200)->nullable();
                });
            }

            if (Schema::hasColumn('employees', 'nom') && Schema::hasColumn('employees', 'prenom')) {
                foreach (DB::table('employees')->get(['id', 'nom', 'prenom']) as $employee) {
                    DB::table('employees')->where('id', $employee->id)->update([
                        'nom_complet' => trim($employee->nom.' '.$employee->prenom),
                    ]);
                }

                Schema::table('employees', function (Blueprint $table) {
                    $table->dropUnique(['nom', 'prenom']);
                    $table->dropIndex(['nom', 'prenom']);
                    $table->dropColumn(['nom', 'prenom']);
                });
            }

            if (Schema::hasColumn('employees', 'email')) {
                Schema::table('employees', function (Blueprint $table) {
                    $table->dropUnique(['email']);
                    $table->dropColumn('email');
                });
            }
            if (Schema::hasColumn('employees', 'telephone')) {
                Schema::table('employees', fn (Blueprint $table) => $table->dropColumn('telephone'));
            }

            Schema::table('employees', function (Blueprint $table) {
                $table->string('nom_complet', 200)->nullable(false)->change();
                $table->unique('nom_complet');
            });
        }

        if (Schema::hasTable('ex_employees')) {
            if (!Schema::hasColumn('ex_employees', 'nom_complet')) {
                Schema::table('ex_employees', function (Blueprint $table) {
                    $table->string('nom_complet', 200)->nullable();
                });
            }

            if (Schema::hasColumn('ex_employees', 'nom') && Schema::hasColumn('ex_employees', 'prenom')) {
                foreach (DB::table('ex_employees')->get(['id', 'nom', 'prenom']) as $employee) {
                    DB::table('ex_employees')->where('id', $employee->id)->update([
                        'nom_complet' => trim(($employee->nom ?? '').' '.($employee->prenom ?? '')),
                    ]);
                }
                Schema::table('ex_employees', function (Blueprint $table) {
                    $table->dropColumn(['nom', 'prenom']);
                });
            }

            Schema::table('ex_employees', function (Blueprint $table) {
                $table->dropColumn(['email', 'telephone']);
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('employees') && Schema::hasColumn('employees', 'nom_complet')) {
            Schema::table('employees', function (Blueprint $table) {
                $table->dropUnique(['nom_complet']);
                $table->string('nom')->nullable();
                $table->string('prenom')->nullable();
                $table->string('email')->nullable()->unique();
                $table->string('telephone')->nullable();
            });

            foreach (DB::table('employees')->get(['id', 'nom_complet']) as $employee) {
                DB::table('employees')->where('id', $employee->id)->update([
                    'nom' => $employee->nom_complet,
                    'prenom' => '',
                ]);
            }

            Schema::table('employees', function (Blueprint $table) {
                $table->string('nom')->nullable(false)->change();
                $table->string('prenom')->nullable(false)->change();
                $table->unique(['nom', 'prenom']);
                $table->index(['nom', 'prenom']);
                $table->dropColumn('nom_complet');
            });
        }

        if (Schema::hasTable('ex_employees') && Schema::hasColumn('ex_employees', 'nom_complet')) {
            Schema::table('ex_employees', function (Blueprint $table) {
                $table->string('nom')->nullable();
                $table->string('prenom')->nullable();
                $table->string('email')->nullable();
                $table->string('telephone')->nullable();
            });
            foreach (DB::table('ex_employees')->get(['id', 'nom_complet']) as $employee) {
                DB::table('ex_employees')->where('id', $employee->id)->update([
                    'nom' => $employee->nom_complet,
                    'prenom' => null,
                ]);
            }
            Schema::table('ex_employees', fn (Blueprint $table) => $table->dropColumn('nom_complet'));
        }
    }
};
