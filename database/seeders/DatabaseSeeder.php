<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $this->call([
            ProvinceSeeder::class,
            RolePermissionSeeder::class,
            DemoDataSeeder::class,
        ]);

        $superAdminUser = User::updateOrCreate(
            ['matricule' => '29042005'],
            [
                'name' => 'med khalid',
                'nom' => 'khalid',
                'prenom' => 'med',
                'role' => 'Super Admin',
                'email' => 'med.khalid@srm-sm.ma',
                'password' => bcrypt('29042005'),
                'statut' => 'actif',
            ]
        );

        $superAdminRole = Role::where('slug', 'super-admin')->first();
        if ($superAdminRole) {
            $superAdminUser->roles()->syncWithoutDetaching([$superAdminRole->id]);
        }
    }
}
