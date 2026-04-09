<?php

namespace Database\Factories;

use App\Models\Module;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Module>
 */
class ModuleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $modules = ['users', 'roles', 'permissions', 'settings', 'reports', 'dashboard'];

        return [
            'name' => $this->faker->randomElement($modules),
            'slug' => $this->faker->unique()->randomElement($modules),
            'description' => $this->faker->sentence(),
        ];
    }
}
