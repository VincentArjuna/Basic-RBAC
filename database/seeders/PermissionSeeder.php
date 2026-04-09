<?php

namespace Database\Seeders;

use App\Models\Permission;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
            // User management
            ['name' => 'Create users', 'slug' => 'users.create', 'module' => 'users', 'description' => 'Create new users'],
            ['name' => 'Read users', 'slug' => 'users.read', 'module' => 'users', 'description' => 'View users list and details'],
            ['name' => 'Update users', 'slug' => 'users.update', 'module' => 'users', 'description' => 'Edit user information'],
            ['name' => 'Delete users', 'slug' => 'users.delete', 'module' => 'users', 'description' => 'Delete users'],
            ['name' => 'Manage users', 'slug' => 'users.manage', 'module' => 'users', 'description' => 'Full user management'],
            ['name' => 'Assign roles', 'slug' => 'roles.assign', 'module' => 'users', 'description' => 'Assign roles to users'],

            // Role management
            ['name' => 'Create roles', 'slug' => 'roles.create', 'module' => 'roles', 'description' => 'Create new roles'],
            ['name' => 'Read roles', 'slug' => 'roles.read', 'module' => 'roles', 'description' => 'View roles list and details'],
            ['name' => 'Update roles', 'slug' => 'roles.update', 'module' => 'roles', 'description' => 'Edit role information'],
            ['name' => 'Delete roles', 'slug' => 'roles.delete', 'module' => 'roles', 'description' => 'Delete roles'],
            ['name' => 'Manage roles', 'slug' => 'roles.manage', 'module' => 'roles', 'description' => 'Full role management'],
            ['name' => 'Assign permissions', 'slug' => 'permissions.assign', 'module' => 'roles', 'description' => 'Assign permissions to roles'],

            // Permission management
            ['name' => 'Create permissions', 'slug' => 'permissions.create', 'module' => 'permissions', 'description' => 'Create new permissions'],
            ['name' => 'Read permissions', 'slug' => 'permissions.read', 'module' => 'permissions', 'description' => 'View permissions list and details'],
            ['name' => 'Update permissions', 'slug' => 'permissions.update', 'module' => 'permissions', 'description' => 'Edit permission information'],
            ['name' => 'Delete permissions', 'slug' => 'permissions.delete', 'module' => 'permissions', 'description' => 'Delete permissions'],
            ['name' => 'Manage permissions', 'slug' => 'permissions.manage', 'module' => 'permissions', 'description' => 'Full permission management'],
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate(
                ['slug' => $permission['slug']],
                $permission
            );
        }
    }
}
