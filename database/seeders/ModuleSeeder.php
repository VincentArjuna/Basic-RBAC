<?php

namespace Database\Seeders;

use App\Models\Module;
use Illuminate\Database\Seeder;

class ModuleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $modules = [
            ['name' => 'Users', 'slug' => 'users', 'description' => 'User management permissions'],
            ['name' => 'Roles', 'slug' => 'roles', 'description' => 'Role management permissions'],
            ['name' => 'Permissions', 'slug' => 'permissions', 'description' => 'Permission management permissions'],
            ['name' => 'Settings', 'slug' => 'settings', 'description' => 'Application settings permissions'],
            ['name' => 'Reports', 'slug' => 'reports', 'description' => 'Reports and analytics permissions'],
            ['name' => 'Dashboard', 'slug' => 'dashboard', 'description' => 'Dashboard access permissions'],
        ];

        foreach ($modules as $module) {
            Module::firstOrCreate(
                ['slug' => $module['slug']],
                $module
            );
        }
    }
}
