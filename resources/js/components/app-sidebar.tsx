import { Link } from '@inertiajs/react';
import { BookOpen, Folder, FolderGit2, LayoutGrid, Shield, Users as UsersIcon } from 'lucide-react';
import { usePage } from '@inertiajs/react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { auth } = usePage().props as unknown as {
        auth: {
            user: { email: string } | null;
            permissions: string[];
            roles: string[];
        };
    };

    // Check if user has admin permissions
    const canManageUsers = auth?.permissions?.includes('users.read');
    const canManageRoles = auth?.permissions?.includes('roles.read');
    const canManagePermissions = auth?.permissions?.includes('permissions.read');
    const isAdmin = auth?.roles?.includes('admin');

    const adminNavItems: NavItem[] = [];

    if (canManageUsers) {
        adminNavItems.push({
            title: 'Users',
            href: '/admin/users',
            icon: UsersIcon,
        });
    }

    if (canManageRoles) {
        adminNavItems.push({
            title: 'Roles',
            href: '/admin/roles',
            icon: Shield,
        });
    }

    if (canManagePermissions) {
        adminNavItems.push({
            title: 'Permissions',
            href: '/admin/permissions',
            icon: Shield,
        });
        adminNavItems.push({
            title: 'Modules',
            href: '/admin/modules',
            icon: Folder,
        });
    }

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
                {adminNavItems.length > 0 && (
                    <NavMain items={adminNavItems} title="Administration" />
                )}
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
