import { Head, Link, useForm } from '@inertiajs/react';

interface RoleEditProps {
    role: {
        id: number;
        name: string;
        slug: string;
        description: string | null;
        is_default: boolean;
        permissions: Array<{ id: number }>;
    };
    permissions: {
        [key: string]: Array<{
            id: number;
            name: string;
            slug: string;
            description: string | null;
        }>;
    };
}

export default function RoleEdit({ role, permissions }: RoleEditProps) {
    const { data, setData, put, processing, errors } = useForm({
        name: role.name,
        slug: role.slug,
        description: role.description || '',
        is_default: role.is_default,
        permissions: role.permissions.map((p) => p.id),
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/roles/${role.id}`, data);
    };

    const modules = Object.keys(permissions).sort();

    return (
        <>
            <Head title={`Edit Role: ${role.name}`} />
            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Edit Role</h1>
                    <Link
                        href={`/admin/roles/${role.id}`}
                        className="rounded bg-gray-100 px-4 py-2 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
                    >
                        Cancel
                    </Link>
                </div>

                <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Role Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full rounded-md border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="slug" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Slug
                            </label>
                            <input
                                id="slug"
                                type="text"
                                value={data.slug}
                                onChange={(e) => setData('slug', e.target.value)}
                                className="w-full rounded-md border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                            />
                            {errors.slug && (
                                <p className="mt-1 text-sm text-red-600">{errors.slug}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="description" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Description
                            </label>
                            <textarea
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={3}
                                className="w-full rounded-md border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                            />
                            {errors.description && (
                                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                            )}
                        </div>

                        <div className="flex items-center">
                            <input
                                id="is_default"
                                type="checkbox"
                                checked={data.is_default}
                                onChange={(e) => setData('is_default', e.target.checked)}
                                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600"
                            />
                            <label htmlFor="is_default" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                                Default Role
                            </label>
                            {errors.is_default && (
                                <p className="ml-2 text-sm text-red-600">{errors.is_default}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-3 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Permissions
                            </label>
                            <div className="space-y-4">
                                {modules.map((module) => (
                                    <div key={module} className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                                        <h3 className="mb-3 text-sm font-semibold capitalize text-gray-900 dark:text-white">
                                            {module}
                                        </h3>
                                        <div className="space-y-2">
                                            {permissions[module].map((permission) => (
                                                <div key={permission.id} className="flex items-center">
                                                    <input
                                                        id={`perm-${permission.id}`}
                                                        type="checkbox"
                                                        checked={data.permissions.includes(permission.id)}
                                                        onChange={(e) => {
                                                            if (e.target.checked) {
                                                                setData('permissions', [...data.permissions, permission.id]);
                                                            } else {
                                                                setData('permissions', data.permissions.filter((id) => id !== permission.id));
                                                            }
                                                        }}
                                                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600"
                                                    />
                                                    <label htmlFor={`perm-${permission.id}`} className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                                                        {permission.name}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {errors.permissions && (
                                <p className="mt-1 text-sm text-red-600">{errors.permissions}</p>
                            )}
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            <Link
                                href={`/admin/roles/${role.id}`}
                                className="rounded bg-gray-100 px-4 py-2 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Role'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

RoleEdit.layout = {
    breadcrumbs: [
        {
            title: 'Roles',
            href: '/admin/roles',
        },
        {
            title: 'Edit',
            href: '',
        },
    ],
};
