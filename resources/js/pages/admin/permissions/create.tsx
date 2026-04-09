import { Head, Link, useForm } from '@inertiajs/react';

interface PermissionCreateProps {
    modules: Array<{
        id: number;
        name: string;
        slug: string;
        description: string | null;
    }>;
}

export default function PermissionCreate({ modules }: PermissionCreateProps) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        slug: '',
        description: '',
        module: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/permissions', data);
    };

    return (
        <>
            <Head title="Create Permission" />
            <div className="space-y-6 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Create Permission</h1>
                    <Link
                        href="/admin/permissions"
                        className="rounded bg-gray-100 px-4 py-2 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
                    >
                        Cancel
                    </Link>
                </div>

                <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Permission Name
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full rounded-md border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                                error={errors.name}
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
                                placeholder="e.g., users.create"
                                className="w-full rounded-md border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                                error={errors.slug}
                            />
                            {errors.slug && (
                                <p className="mt-1 text-sm text-red-600">{errors.slug}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="module" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Module
                            </label>
                            <select
                                id="module"
                                value={data.module}
                                onChange={(e) => setData('module', e.target.value)}
                                className="w-full rounded-md border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700"
                            >
                                <option value="">Select a module...</option>
                                {modules.map((module) => (
                                    <option key={module.id} value={module.slug}>
                                        {module.name}
                                    </option>
                                ))}
                            </select>
                            {errors.module && (
                                <p className="mt-1 text-sm text-red-600">{errors.module}</p>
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
                                error={errors.description}
                            />
                            {errors.description && (
                                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                            )}
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            <Link
                                href="/admin/permissions"
                                className="rounded bg-gray-100 px-4 py-2 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Creating...' : 'Create Permission'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

PermissionCreate.layout = {
    breadcrumbs: [
        {
            title: 'Permissions',
            href: '/admin/permissions',
        },
        {
            title: 'Create',
            href: '',
        },
    ],
};
