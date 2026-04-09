# Laravel Basic RBAC

A complete Role-Based Access Control (RBAC) system built with Laravel 13, React 19, and Inertia.js v3.

## Features

- **User Management**: Create, view, edit, and delete users with role assignment
- **Role Management**: Create, view, edit, and delete roles with permission assignment
- **Permission Management**: Create, view, edit, and delete permissions organized by module
- **Module Management**: Organize permissions by modules (users, roles, permissions, etc.)
- **User Status**: Active/Inactive status for users
- **Authorization**: Laravel Gates-based authorization with middleware support
- **Admin Protection**: All admin routes require specific permissions

## Tech Stack

- **Backend**: Laravel 13 (PHP 8.3+)
- **Frontend**: React 19 with TypeScript
- **SPA Adapter**: Inertia.js v3
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui + Radix UI
- **Authentication**: Laravel Fortify
- **Testing**: Pest

## Requirements

- PHP 8.3 or higher
- Composer
- Node.js & NPM
- PostgreSQL (or other supported database)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd laravel-basic-rbac
```

2. Install dependencies:
```bash
composer install
npm install
```

3. Configure environment:
```bash
cp .env.example .env
php artisan key:generate
```

Edit `.env` and set your database credentials.

4. Run migrations and seeders:
```bash
php artisan migrate
php artisan db:seed
```

This creates:
- An admin user (`admin@example.com` / `password`)
- Default roles (Admin, User)
- Default permissions organized by module
- Default modules

5. Start development servers:
```bash
composer dev
```

Or individually:
```bash
php artisan serve
npm run dev
```

## Default Admin Credentials

- **Email**: `admin@example.com`
- **Password**: `password`

## Architecture

### RBAC Model

- **Users** can have multiple **Roles**
- **Roles** can have multiple **Permissions**
- **Permissions** are organized by **Modules**

### Permissions Format

Permissions follow the pattern: `{resource}.{action}`
- `users.read` - View users
- `users.create` - Create users
- `users.update` - Edit users
- `users.delete` - Delete users
- Same pattern for `roles.*` and `permissions.*`

### Authorization

The system uses Laravel Gates for authorization:

```php
// In controllers
Gate::authorize('users.read');

// In routes
Route::middleware('permission:users.create')
```

### Super Admin

Users with the `admin` role bypass all permission checks.

### Inactive Users

Inactive users (`is_active = false`) are denied all access.

## Database Schema

### Users Table
- Standard Laravel users
- `is_active` - Boolean for active/inactive status

### Roles Table
- `id`, `name`, `slug` (unique)
- `description` - Optional description
- `is_default` - Whether this is a default role

### Permissions Table
- `id`, `name`, `slug` (unique)
- `description` - Optional description
- `module` - Module grouping (e.g., "users", "roles")

### Modules Table
- `id`, `name`, `slug` (unique)
- `description` - Optional description

### Pivot Tables
- `role_user` - User ↔ Role relationship
- `permission_role` - Role ↔ Permission relationship

## Admin Routes

All admin routes are protected by permission middleware:

| Route | Permission Required |
|-------|-------------------|
| `/admin/users` | `users.read` |
| `/admin/users/create` | `users.create` |
| `/admin/users/{id}/edit` | `users.update` |
| `/admin/roles` | `roles.read` |
| `/admin/roles/create` | `roles.create` |
| `/admin/roles/{id}/edit` | `roles.update` |
| `/admin/permissions` | `permissions.read` |
| `/admin/permissions/create` | `permissions.create` |
| `/admin/permissions/{id}/edit` | `permissions.update` |
| `/admin/modules` | `modules.read` |
| `/admin/modules/create` | `modules.create` |

## Commands

### Development
```bash
composer dev          # Start all dev services
npm run dev           # Vite dev server only
php artisan serve     # Laravel server only
```

### Testing
```bash
composer test         # Run Pint + Pest tests
php artisan test      # Pest tests only
```

### Code Quality
```bash
composer lint         # Fix code style (Pint)
npm run lint          # Fix JS/TS style (ESLint)
npm run format        # Format frontend (Prettier)
composer ci:check     # Run all CI checks
```

### Build
```bash
npm run build         # Build for production
```

## Project Structure

```
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Admin/          # Admin controllers
│   │   ├── Middleware/         # Permission middleware
│   │   └── Requests/           # Form requests
│   ├── Models/                 # Eloquent models
│   └── Providers/
│       └── PermissionsServiceProvider.php  # Gates definition
├── database/
│   ├── migrations/             # Database migrations
│   ├── seeders/                # Seeders
│   └── factories/              # Model factories
├── resources/js/
│   ├── components/             # React components
│   ├── layouts/                # Layout components
│   └── pages/
│       └── admin/              # Admin pages
│           ├── users/
│           ├── roles/
│           ├── permissions/
│           └── modules/
└── routes/
    └── admin.php               # Admin routes
```

## Security Considerations

- All admin routes require authentication
- Permission checks on both backend and frontend
- CSRF protection via Laravel
- Password hashing via bcrypt
- SQL injection protection via Eloquent ORM

## License

This project is open-sourced software licensed under the MIT license.
