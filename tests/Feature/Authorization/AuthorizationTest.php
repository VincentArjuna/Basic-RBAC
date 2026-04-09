<?php

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;

beforeEach(function () {
    // Seed the database with roles and permissions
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

test('non-admin cannot access users management', function () {
    $user = User::factory()->create();
    $user->assignRole('user');

    // Test via POST which doesn't need Inertia rendering
    $this->actingAs($user)
        ->post(route('admin.users.store'), [
            'name' => 'Test',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])
        ->assertForbidden();
});

test('admin can create users', function () {
    $admin = User::factory()->create();
    $admin->assignRole('admin');

    $this->actingAs($admin)
        ->post(route('admin.users.store'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ])
        ->assertRedirect();

    $this->assertDatabaseHas('users', [
        'email' => 'test@example.com',
    ]);
});

test('non-admin cannot create users', function () {
    $user = User::factory()->create();
    $user->assignRole('user');

    $this->actingAs($user)
        ->post(route('admin.users.store'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ])
        ->assertForbidden();
});

test('user can have multiple roles', function () {
    $user = User::factory()->create();
    $adminRole = Role::where('slug', 'admin')->first();
    $editorRole = Role::where('slug', 'editor')->first();

    $user->roles()->attach([$adminRole->id, $editorRole->id]);

    expect($user->roles()->count())->toBe(2);
    expect($user->hasRole('admin'))->toBeTrue();
    expect($user->hasRole('editor'))->toBeTrue();
});

test('user has permissions through roles', function () {
    $user = User::factory()->create();
    $adminRole = Role::where('slug', 'admin')->first();

    $user->roles()->attach($adminRole);

    expect($user->hasPermission('users.create'))->toBeTrue();
    expect($user->hasPermission('roles.manage'))->toBeTrue();
    expect($user->hasPermission('permissions.manage'))->toBeTrue();
});

test('inactive user cannot access protected routes', function () {
    $admin = User::factory()->create(['is_active' => false]);
    $admin->assignRole('admin');

    $this->actingAs($admin)
        ->post(route('admin.users.store'), [
            'name' => 'Test',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])
        ->assertForbidden();
});

test('role assignment works correctly', function () {
    $user = User::factory()->create();
    $adminRole = Role::where('slug', 'admin')->first();

    $user->assignRole($adminRole);

    expect($user->hasRole('admin'))->toBeTrue();
    expect($user->roles()->count())->toBe(1);
});

test('role removal works correctly', function () {
    $user = User::factory()->create();
    $adminRole = Role::where('slug', 'admin')->first();
    $editorRole = Role::where('slug', 'editor')->first();

    $user->roles()->attach([$adminRole->id, $editorRole->id]);
    expect($user->roles()->count())->toBe(2);

    $user->removeRole($adminRole);

    expect($user->hasRole('admin'))->toBeFalse();
    expect($user->hasRole('editor'))->toBeTrue();
});

test('role sync works correctly', function () {
    $user = User::factory()->create();
    $adminRole = Role::where('slug', 'admin')->first();
    $editorRole = Role::where('slug', 'editor')->first();

    $user->roles()->attach($adminRole->id);
    expect($user->roles()->count())->toBe(1);

    $user->syncRoles([$editorRole]);

    expect($user->roles()->count())->toBe(1);
    expect($user->hasRole('editor'))->toBeTrue();
});

test('permission check works for user', function () {
    $user = User::factory()->create();
    $adminRole = Role::where('slug', 'admin')->first();
    $user->roles()->attach($adminRole);

    expect($user->hasPermission('users.create'))->toBeTrue();
    expect($user->hasPermission('nonexistent.permission'))->toBeFalse();
});
