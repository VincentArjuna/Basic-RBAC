<?php

namespace App\Providers;

use App\Models\User;
use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Gate;

class PermissionsServiceProvider extends ServiceProvider
{
    /**
     * Register any authentication / authorization services.
     */
    public function boot(): void
    {
        // Generic permission gate
        Gate::define('permission', function (User $user, string $permission) {
            return $user->hasPermission($permission);
        });

        // User management gates
        Gate::define('users.create', fn (User $user) => $user->hasPermission('users.create'));
        Gate::define('users.read', fn (User $user) => $user->hasPermission('users.read'));
        Gate::define('users.update', fn (User $user) => $user->hasPermission('users.update'));
        Gate::define('users.delete', fn (User $user) => $user->hasPermission('users.delete'));
        Gate::define('users.manage', fn (User $user) => $user->hasPermission('users.manage'));
        Gate::define('roles.assign', fn (User $user) => $user->hasPermission('roles.assign'));

        // Role management gates
        Gate::define('roles.create', fn (User $user) => $user->hasPermission('roles.create'));
        Gate::define('roles.read', fn (User $user) => $user->hasPermission('roles.read'));
        Gate::define('roles.update', fn (User $user) => $user->hasPermission('roles.update'));
        Gate::define('roles.delete', fn (User $user) => $user->hasPermission('roles.delete'));
        Gate::define('roles.manage', fn (User $user) => $user->hasPermission('roles.manage'));
        Gate::define('permissions.assign', fn (User $user) => $user->hasPermission('permissions.assign'));

        // Permission management gates
        Gate::define('permissions.create', fn (User $user) => $user->hasPermission('permissions.create'));
        Gate::define('permissions.read', fn (User $user) => $user->hasPermission('permissions.read'));
        Gate::define('permissions.update', fn (User $user) => $user->hasPermission('permissions.update'));
        Gate::define('permissions.delete', fn (User $user) => $user->hasPermission('permissions.delete'));
        Gate::define('permissions.manage', fn (User $user) => $user->hasPermission('permissions.manage'));

        // Role-based gates (shortcuts)
        Gate::define('is-admin', fn (User $user) => $user->hasRole('admin'));
        Gate::define('is-editor', fn (User $user) => $user->hasRole('editor'));

        // Super admin gate (has admin role)
        Gate::before(function (User $user, string $ability) {
            if ($user->hasRole('admin') && $user->isActive()) {
                return true;
            }
        });

        // Inactive users cannot do anything
        Gate::before(function (User $user, string $ability) {
            if (!$user->isActive()) {
                return false;
            }
        });
    }
}
