import { Head, Link } from '@inertiajs/react';

interface RolesIndexProps {
    roles: {
        data: Array<{
            id: number;
            name: string;
            slug: string;
            description: string | null;
            is_default: boolean;
            users_count: number;
            permissions: Array<{ name: string }>;
        }>;
        links: Array<{ url: string | null; label: string; active: boolean }>;
    };
}

export default function RolesIndex({ roles }: RolesIndexProps) {
    return (
        <>
            <Head title="Roles" />
            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Roles</h1>
                    <Link
                        href="/admin/roles/create"
                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        Create Role
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {roles.data.map((role) => (
                        <div
                            key={role.id}
                            className="rounded-lg border border-gray-200 p-6 dark:border-gray-700"
                        >
                            <div className="mb-4 flex items-center justify-between">
                                <h3 className="text-xl font-bold">{role.name}</h3>
                                {role.is_default && (
                                    <span className="rounded bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                        Default
                                    </span>
                                )}
                            </div>
                            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                                {role.slug}
                            </p>
                            {role.description && (
                                <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
                                    {role.description}
                                </p>
                            )}
                            <div className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                                {role.users_count} user{role.users_count !== 1 ? 's' : ''}
                            </div>
                            <div className="flex gap-2">
                                <Link
                                    href={`/admin/roles/${role.id}`}
                                    className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                                >
                                    View
                                </Link>
                                <Link
                                    href={`/admin/roles/${role.id}/edit`}
                                    className="rounded bg-blue-100 px-3 py-1 text-sm text-blue-700 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800"
                                >
                                    Edit
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

RolesIndex.layout = {
    breadcrumbs: [
        {
            title: 'Roles',
            href: '/admin/roles',
        },
    ],
};
