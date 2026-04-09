<?php

namespace Database\Factories;

use App\Models\Permission;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Permission>
 */
class PermissionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $action = fake()->randomElement(['create', 'read', 'update', 'delete', 'manage']);
        $resource = fake()->randomElement(['users', 'roles', 'permissions', 'settings', 'posts', 'comments']);
        $name = "{$action} {$resource}";

        return [
            'name' => ucfirst($name),
            'slug' => Str::slug($name, '.'),
            'description' => fake()->optional()->sentence(),
            'module' => $resource,
        ];
    }
}
