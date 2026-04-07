# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Laravel 13 + React 19 application using Inertia.js v3 for a monolithic SPA-like experience. Authentication is handled by Laravel Fortify with support for two-factor authentication, email verification, and password reset.

## Commands

### Development
- `composer dev` - Starts all development services (server, queue, logs, vite) in parallel
- `npm run dev` - Starts Vite dev server only
- `php artisan serve` - Starts Laravel development server only

### Testing
- `composer test` - Runs Pint (lint check) and Pest tests
- `php artisan test` - Runs Pest tests directly
- `php artisan test --filter="test_name"` - Run a specific test

### Code Quality
- `composer lint` - Run Laravel Pint to fix code style
- `composer lint:check` - Check code style without fixing
- `npm run lint` - Run ESLint with auto-fix
- `npm run format` - Run Prettier to format frontend code
- `composer ci:check` - Run all CI checks (lint, format, types, tests)

### Build
- `npm run build` - Build frontend assets for production

## Architecture

### Backend Structure

- **Routes**: Split into `routes/web.php` (main routes) and `routes/settings.php` (settings section)
- **Controllers**: Organized by feature (e.g., `App\Http\Controllers\Settings\ProfileController`)
- **Form Requests**: Validation rules in `app/Http/Requests/Settings/`
- **Models**: Using modern PHP 8.3 attributes (`#[Fillable]`, `#[Hidden]`) instead of properties
- **Fortify**: Authentication scaffolding via Laravel Fortify (no traditional controllers for auth)

### Frontend Structure

- **Entry Point**: `resources/js/app.tsx` - Configures Inertia with layout resolution
- **Layouts**: Resolved dynamically based on page name prefix:
  - Pages starting with `auth/` → `AuthLayout`
  - Pages starting with `settings/` → `[AppLayout, SettingsLayout]`
  - Other pages → `AppLayout`
- **Components**: Located in `resources/js/components/` using shadcn/ui + Radix UI patterns
- **Pages**: Inertia pages in `resources/js/pages/` corresponding to route names

### Wayfinder Integration

Laravel Wayfinder auto-generates type-safe route functions in `resources/js/routes/`. When adding new routes:

1. Define the route in `routes/*.php`
2. Run `php artisan boost:update` to regenerate route types
3. Import and use in React: `import { dashboard } from '@/routes'`

Route usage patterns:
- `dashboard()` → returns `{ url, method }`
- `dashboard.url()` → returns URL string
- `dashboard.form` → returns `{ action, method }` for forms

### Testing Patterns

Pest tests use factories and follow these patterns:

```php
// Creating authenticated users
$user = User::factory()->create();
$this->actingAs($user);

// Making requests
$response = $this->get(route('dashboard'));
$response->assertOk();

// Assertions with Pest's expect()
expect($user->name)->toBe('Test User');
```

### TypeScript Configuration

- Path alias: `@/*` maps to `resources/js/*`
- Strict mode enabled
- React Compiler plugin enabled for automatic optimizations

## Key Dependencies

- **Laravel 13** - Backend framework
- **Laravel Fortify** - Authentication backend
- **Inertia.js v3** - SPA adapter
- **React 19** - Frontend framework
- **Tailwind CSS v4** - Styling with Vite plugin
- **Radix UI** - Unstyled component primitives
- **Pest** - Testing framework
- **Laravel Pint** - Code style (laravel preset)
- **Laravel Wayfinder** - Type-safe routes
