import { Head, Link } from '@inertiajs/react';
import type { User } from '@/types';

interface UserShowProps {
    user: User & {
        roles: Array<{
            id: number;
            name: string;
            slug: string;
            permissions: Array<{
                id: number;
                name: string;
                slug: string;
                module: string | null;
            }>;
        }>;
    };
}

export default function UserShow({ user }: UserShowProps) {
    // Collect all permissions from all roles
    const allPermissions = user.roles.flatMap((role) => role.permissions);
    const uniquePermissions = Array.from(
        new Map(allPermissions.map((p) => [p.id, p])).values()
    ).sort((a, b) => (a.module || '').localeCompare(b.module || ''));

    // Group permissions by module
    const permissionsByModule: Record<string, typeof uniquePermissions> = {};
    uniquePermissions.forEach((perm) => {
        const module = perm.module || 'Other';

        if (!permissionsByModule[module]) {
            permissionsByModule[module] = [];
        }

        permissionsByModule[module].push(perm);
    });

    return (
        <>
            <Head title={`User: ${user.name}`} />
            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">User Details</h1>
                    <div className="flex gap-3">
                        <Link
                            href={`/admin/users/${user.id}/edit`}
                            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            Edit User
                        </Link>
                        <Link
                            href="/admin/users"
                            className="rounded bg-gray-100 px-4 py-2 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
                        >
                            Back to Users
                        </Link>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* User Info Card */}
                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                        <h2 className="mb-4 text-xl font-semibold">User Information</h2>
                        <div className="space-y-3">
                            <div>
                                <span className="text-sm text-gray-500 dark:text-gray-400">Name</span>
                                <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                            </div>
                            <div>
                                <span className="text-sm text-gray-500 dark:text-gray-400">Email</span>
                                <p className="font-medium text-gray-900 dark:text-white">{user.email}</p>
                            </div>
                            <div>
                                <span className="text-sm text-gray-500 dark:text-gray-400">Status</span>
                                <p>
                                    <span className={`inline-flex rounded-full px-2 text-xs font-semibold ${user.is_active
                                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                        }`}>
                                        {user.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Roles Card */}
                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                        <h2 className="mb-4 text-xl font-semibold">Roles ({user.roles.length})</h2>
                        {user.roles.length > 0 ? (
                            <div className="space-y-2">
                                {user.roles.map((role) => (
                                    <div
                                        key={role.id}
                                        className="flex items-center justify-between rounded border border-gray-200 px-3 py-2 dark:border-gray-700"
                                    >
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">{role.name}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{role.slug}</p>
                                        </div>
                                        <span className="rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                            {role.permissions.length} permissions
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 dark:text-gray-400">No roles assigned</p>
                        )}
                    </div>
                </div>

                {/* Permissions Card */}
                <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <h2 className="mb-4 text-xl font-semibold">All Permissions ({uniquePermissions.length})</h2>
                    {uniquePermissions.length > 0 ? (
                        <div className="space-y-4">
                            {Object.entries(permissionsByModule).map(([module, perms]) => (
                                <div key={module}>
                                    <h3 className="mb-2 text-sm font-semibold capitalize text-gray-700 dark:text-gray-300">
                                        {module}
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {perms.map((perm) => (
                                            <span
                                                key={perm.id}
                                                className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                                            >
                                                {perm.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 dark:text-gray-400">No permissions available</p>
                    )}
                </div>
            </div>
        </>
    );
}

UserShow.layout = {
    breadcrumbs: [
        {
            title: 'Users',
            href: '/admin/users',
        },
        {
            title: 'View',
            href: '',
        },
    ],
};
