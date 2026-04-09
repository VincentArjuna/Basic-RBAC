import { Head, Link } from '@inertiajs/react';

interface RoleShowProps {
    role: {
        id: number;
        name: string;
        slug: string;
        description: string | null;
        is_default: boolean;
        permissions: Array<{
            id: number;
            name: string;
            slug: string;
            module: string | null;
            description: string | null;
        }>;
        users: Array<{
            id: number;
            name: string;
            email: string;
            is_active: boolean;
        }>;
    };
}

export default function RoleShow({ role }: RoleShowProps) {
    // Group permissions by module
    const permissionsByModule: Record<string, typeof role.permissions> = {};
    role.permissions.forEach((perm) => {
        const module = perm.module || 'Other';
        if (!permissionsByModule[module]) {
            permissionsByModule[module] = [];
        }
        permissionsByModule[module].push(perm);
    });

    const sortedModules = Object.keys(permissionsByModule).sort();

    return (
        <>
            <Head title={`Role: ${role.name}`} />
            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Role Details</h1>
                    <div className="flex gap-3">
                        <Link
                            href={`/admin/roles/${role.id}/edit`}
                            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            Edit Role
                        </Link>
                        <Link
                            href="/admin/roles"
                            className="rounded bg-gray-100 px-4 py-2 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
                        >
                            Back to Roles
                        </Link>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Role Info Card */}
                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-xl font-semibold">Role Information</h2>
                            {role.is_default && (
                                <span className="rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                    Default
                                </span>
                            )}
                        </div>
                        <div className="space-y-3">
                            <div>
                                <span className="text-sm text-gray-500 dark:text-gray-400">Name</span>
                                <p className="font-medium text-gray-900 dark:text-white">{role.name}</p>
                            </div>
                            <div>
                                <span className="text-sm text-gray-500 dark:text-gray-400">Slug</span>
                                <p className="font-medium text-gray-900 dark:text-white">{role.slug}</p>
                            </div>
                            {role.description && (
                                <div>
                                    <span className="text-sm text-gray-500 dark:text-gray-400">Description</span>
                                    <p className="font-medium text-gray-900 dark:text-white">{role.description}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Stats Card */}
                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                        <h2 className="mb-4 text-xl font-semibold">Statistics</h2>
                        <div className="space-y-3">
                            <div>
                                <span className="text-sm text-gray-500 dark:text-gray-400">Total Permissions</span>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{role.permissions.length}</p>
                            </div>
                            <div>
                                <span className="text-sm text-gray-500 dark:text-gray-400">Users with this Role</span>
                                <p className="text-2xl font-bold text-gray-900 dark:text-white">{role.users.length}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Permissions Card */}
                <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <h2 className="mb-4 text-xl font-semibold">Permissions ({role.permissions.length})</h2>
                    {role.permissions.length > 0 ? (
                        <div className="space-y-4">
                            {sortedModules.map((module) => (
                                <div key={module} className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                                    <h3 className="mb-3 text-sm font-semibold capitalize text-gray-900 dark:text-white">
                                        {module}
                                    </h3>
                                    <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
                                        {permissionsByModule[module].map((perm) => (
                                            <div key={perm.id} className="rounded border border-gray-200 px-3 py-2 dark:border-gray-700">
                                                <p className="font-medium text-sm text-gray-900 dark:text-white">{perm.name}</p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">{perm.slug}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 dark:text-gray-400">No permissions assigned</p>
                    )}
                </div>

                {/* Users Card */}
                <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <h2 className="mb-4 text-xl font-semibold">Users with this Role ({role.users.length})</h2>
                    {role.users.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead className="bg-gray-50 dark:bg-gray-800">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                                            Name
                                        </th>
                                        <th className="px-4 py-2 text-left text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                                            Email
                                        </th>
                                        <th className="px-4 py-2 text-left text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                                            Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {role.users.map((user) => (
                                        <tr key={user.id}>
                                            <td className="whitespace-nowrap px-4 py-2 text-sm font-medium text-gray-900 dark:text-white">
                                                <Link
                                                    href={`/admin/users/${user.id}`}
                                                    className="text-blue-600 hover:text-blue-900 dark:text-blue-400"
                                                >
                                                    {user.name}
                                                </Link>
                                            </td>
                                            <td className="whitespace-nowrap px-4 py-2 text-sm text-gray-500 dark:text-gray-400">
                                                {user.email}
                                            </td>
                                            <td className="whitespace-nowrap px-4 py-2 text-sm">
                                                <span className={`inline-flex rounded-full px-2 text-xs font-semibold ${
                                                    user.is_active
                                                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                                        : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                }`}>
                                                    {user.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 dark:text-gray-400">No users have this role</p>
                    )}
                </div>
            </div>
        </>
    );
}

RoleShow.layout = {
    breadcrumbs: [
        {
            title: 'Roles',
            href: '/admin/roles',
        },
        {
            title: 'View',
            href: '',
        },
    ],
};
