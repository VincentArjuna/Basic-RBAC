import AppLayout from '@/layouts/app-layout';

export default function AdminLayout({
    breadcrumbs = [],
    children,
}: {
    breadcrumbs?: Array<{ title: string; href: string }>;
    children: React.ReactNode;
}) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            {children}
        </AppLayout>
    );
}
