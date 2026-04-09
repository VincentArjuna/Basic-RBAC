<?php

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;

beforeEach(function () {
    $this->seed(\Database\Seeders\PermissionSeeder::class);
    $this->seed(\Database\Seeders\RoleSeeder::class);
});

test('admin can view roles list', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $this->actingAs($admin)
        ->get(route('admin.roles.index'))
        ->assertOk();
});

test('admin can create a new role', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $permissions = Permission::take(2)->pluck('id');

    $this->actingAs($admin)
        ->post(route('admin.roles.store'), [
            'name' => 'Moderator',
            'slug' => 'moderator',
            'description' => 'Can moderate content',
            'is_default' => false,
            'permissions' => $permissions->toArray(),
        ])
        ->assertRedirect(route('admin.roles.index'))
        ->assertSessionHas('success');

    $this->assertDatabaseHas('roles', [
        'slug' => 'moderator',
        'name' => 'Moderator',
    ]);
});

test('admin can update a role', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $role = Role::factory()->create(['name' => 'Original Name', 'slug' => 'original']);

    $this->actingAs($admin)
        ->put(route('admin.roles.update', $role), [
            'name' => 'Updated Name',
            'slug' => 'original',
            'description' => 'Updated description',
            'is_default' => false,
            'permissions' => [],
        ])
        ->assertRedirect(route('admin.roles.index'))
        ->assertSessionHas('success');

    expect($role->fresh()->name)->toBe('Updated Name');
});

test('admin can delete a role', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $role = Role::factory()->create(['slug' => 'deletable']);

    $this->actingAs($admin)
        ->delete(route('admin.roles.destroy', $role))
        ->assertRedirect(route('admin.roles.index'))
        ->assertSessionHas('success');

    $this->assertDatabaseMissing('roles', [
        'id' => $role->id,
    ]);
});

test('admin cannot delete the admin role', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $adminRole = Role::where('slug', 'admin')->first();

    $this->actingAs($admin)
        ->delete(route('admin.roles.destroy', $adminRole))
        ->assertRedirect()
        ->assertSessionHas('error');

    $this->assertDatabaseHas('roles', [
        'id' => $adminRole->id,
    ]);
});

test('admin can assign permissions to role', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $role = Role::factory()->create();
    $permissions = Permission::take(3)->pluck('id');

    $this->actingAs($admin)
        ->put(route('admin.roles.update', $role), [
            'name' => $role->name,
            'slug' => $role->slug,
            'description' => $role->description,
            'is_default' => false,
            'permissions' => $permissions->toArray(),
        ])
        ->assertRedirect(route('admin.roles.index'));

    expect($role->fresh()->permissions()->count())->toBe(3);
});

test('non-admin cannot access roles list', function () {
    $user = User::factory()->create();
    $user->assignRole('user');

    $this->actingAs($user)
        ->get(route('admin.roles.index'))
        ->assertForbidden();
});
