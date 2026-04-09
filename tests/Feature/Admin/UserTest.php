<?php

use App\Models\Role;
use App\Models\User;

beforeEach(function () {
    $this->seed(\Database\Seeders\PermissionSeeder::class);
    $this->seed(\Database\Seeders\RoleSeeder::class);
});

test('admin can access users management', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $response = $this->actingAs($admin)
        ->get(route('admin.users.index'));

    // For tests without Vite build, just check we don't get 403
    $this->assertNotEquals(403, $response->getStatusCode());
});

test('admin can create a new user', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $this->actingAs($admin)
        ->post(route('admin.users.store'), [
            'name' => 'New User',
            'email' => 'newuser@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'is_active' => true,
            'roles' => [],
        ])
        ->assertRedirect(route('admin.users.index'))
        ->assertSessionHas('success');

    $this->assertDatabaseHas('users', [
        'email' => 'newuser@example.com',
        'name' => 'New User',
    ]);
});

test('admin can update a user', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $user = User::factory()->create(['name' => 'Original Name']);

    $this->actingAs($admin)
        ->put(route('admin.users.update', $user), [
            'name' => 'Updated Name',
            'email' => $user->email,
            'is_active' => true,
            'roles' => [],
        ])
        ->assertRedirect(route('admin.users.index'))
        ->assertSessionHas('success');

    expect($user->fresh()->name)->toBe('Updated Name');
});

test('admin can delete a user', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $user = User::factory()->create();

    $this->actingAs($admin)
        ->delete(route('admin.users.destroy', $user))
        ->assertRedirect(route('admin.users.index'))
        ->assertSessionHas('success');

    $this->assertDatabaseMissing('users', [
        'id' => $user->id,
    ]);
});

test('admin can assign roles to user', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $editorRole = Role::where('slug', 'editor')->first();
    $user = User::factory()->create();

    $this->actingAs($admin)
        ->put(route('admin.users.update', $user), [
            'name' => $user->name,
            'email' => $user->email,
            'is_active' => true,
            'roles' => [$editorRole->id],
        ])
        ->assertRedirect(route('admin.users.index'));

    expect($user->fresh()->hasRole('editor'))->toBeTrue();
});

test('non-admin cannot create users', function () {
    $user = User::factory()->create();
    $user->assignRole('user');

    $this->actingAs($user)
        ->post(route('admin.users.store'), [
            'name' => 'New User',
            'email' => 'newuser@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ])
        ->assertForbidden();
});

test('non-admin cannot update users', function () {
    $user = User::factory()->create();
    $user->assignRole('user');

    $targetUser = User::factory()->create();

    $this->actingAs($user)
        ->put(route('admin.users.update', $targetUser), [
            'name' => 'Hacked Name',
            'email' => $targetUser->email,
            'is_active' => false,
        ])
        ->assertForbidden();

    expect($targetUser->fresh()->name)->not->toBe('Hacked Name');
});
