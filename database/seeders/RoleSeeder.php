<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Admin role - has all permissions
        $adminRole = Role::firstOrCreate(
            ['slug' => 'admin'],
            [
                'name' => 'Administrator',
                'slug' => 'admin',
                'description' => 'Full system access with all permissions',
                'is_default' => false,
            ]
        );

        // Get all permissions and assign to admin
        $adminRole->permissions()->sync(Permission::pluck('id'));

        // Editor role - limited permissions for content management
        $editorRole = Role::firstOrCreate(
            ['slug' => 'editor'],
            [
                'name' => 'Editor',
                'slug' => 'editor',
                'description' => 'Can manage content but not users or roles',
                'is_default' => true,
            ]
        );

        // Assign read-only permissions to editor
        $editorPermissions = Permission::whereIn('slug', [
            'users.read',
            'roles.read',
            'permissions.read',
        ])->pluck('id');

        $editorRole->permissions()->sync($editorPermissions);

        // User role - read-only access
        $userRole = Role::firstOrCreate(
            ['slug' => 'user'],
            [
                'name' => 'User',
                'slug' => 'user',
                'description' => 'Basic user with limited access',
                'is_default' => true,
            ]
        );

        // Assign minimal permissions to user
        $userPermissions = Permission::whereIn('slug', [
            'users.read',
        ])->pluck('id');

        $userRole->permissions()->sync($userPermissions);
    }
}
