<?php

use App\Models\Permission;
use App\Models\User;

beforeEach(function () {
    $this->seed(\Database\Seeders\PermissionSeeder::class);
    $this->seed(\Database\Seeders\RoleSeeder::class);
});

test('admin can view permissions list', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $this->actingAs($admin)
        ->get(route('admin.permissions.index'))
        ->assertOk();
});

test('admin can create a new permission', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $this->actingAs($admin)
        ->post(route('admin.permissions.store'), [
            'name' => 'Delete Posts',
            'slug' => 'posts.delete',
            'description' => 'Can delete posts',
            'module' => 'posts',
        ])
        ->assertRedirect(route('admin.permissions.index'))
        ->assertSessionHas('success');

    $this->assertDatabaseHas('permissions', [
        'slug' => 'posts.delete',
        'name' => 'Delete Posts',
    ]);
});

test('admin can update a permission', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $permission = Permission::factory()->create([
        'name' => 'Original Name',
        'slug' => 'original.slug',
    ]);

    $this->actingAs($admin)
        ->put(route('admin.permissions.update', $permission), [
            'name' => 'Updated Name',
            'slug' => 'original.slug',
            'description' => 'Updated description',
            'module' => 'test',
        ])
        ->assertRedirect(route('admin.permissions.index'))
        ->assertSessionHas('success');

    expect($permission->fresh()->name)->toBe('Updated Name');
});

test('admin can delete a permission', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $permission = Permission::factory()->create();

    $this->actingAs($admin)
        ->delete(route('admin.permissions.destroy', $permission))
        ->assertRedirect(route('admin.permissions.index'))
        ->assertSessionHas('success');

    $this->assertDatabaseMissing('permissions', [
        'id' => $permission->id,
    ]);
});

test('non-admin cannot access permissions list', function () {
    $user = User::factory()->create();
    $user->assignRole('user');

    $this->actingAs($user)
        ->get(route('admin.permissions.index'))
        ->assertForbidden();
});
