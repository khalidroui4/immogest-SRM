<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        $superAdmin = Role::firstOrCreate(
            ['slug' => 'super-admin'],
            [
                'name' => 'Super Administrateur',
                'description' => 'Accès global à tous les modules et données de SRM Patrimoine.',
            ]
        );

        $modules = [
            'dashboard',
            'employees',
            'organisation',
            'provinces_sites',
            'families',
            'materiels',
            'immobilisations',
            'affectations',
            'mouvements',
            'maintenance',
            'inventaires',
            'documents',
            'rapports',
            'users',
            'roles',
            'audit_logs',
            'parametres',
        ];

        $actions = ['view', 'create', 'update', 'delete', 'export'];

        $permissionIds = [];

        foreach ($modules as $module) {
            foreach ($actions as $action) {
                $slug = "{$module}.{$action}";
                $perm = Permission::firstOrCreate(
                    ['slug' => $slug],
                    [
                        'name' => ucfirst($action).' '.str_replace('_', ' ', $module),
                        'module' => $module,
                    ]
                );
                $permissionIds[] = $perm->id;
            }
        }

        $superAdmin->permissions()->sync($permissionIds);
    }
}
