'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/stores/ui-store';
import {
  Workflow,
  LayoutDashboard,
  Play,
  BarChart3,
  Settings,
  Users,
  Key,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Sparkles,
  LayoutTemplate,
  Zap,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Workflows', href: '/workflows', icon: Workflow },
  { name: 'Runs', href: '/runs', icon: Play },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Templates', href: '/templates', icon: LayoutTemplate },
];

const settingsNavigation = [
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Team', href: '/settings/team', icon: Users },
  { name: 'API Keys', href: '/settings/api-keys', icon: Key },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen border-r border-[hsl(225,10%,18%)] bg-[hsl(225,14%,9%)] transition-all duration-300 flex flex-col',
        sidebarCollapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-[hsl(225,10%,18%)] px-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(250,87%,63%)] to-[hsl(200,95%,60%)] flex items-center justify-center flex-shrink-0">
          <Zap className="h-4 w-4 text-white" />
        </div>
        {!sidebarCollapsed && (
          <span className="text-lg font-bold text-white truncate">FlowCraft</span>
        )}
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        <div className={cn('mb-3', !sidebarCollapsed && 'px-2')}>
          {!sidebarCollapsed && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[hsl(225,10%,35%)]">
              Main
            </span>
          )}
        </div>

        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-[hsl(250,87%,63%)]/10 text-[hsl(250,87%,70%)] border border-[hsl(250,87%,63%)]/20'
                  : 'text-[hsl(225,10%,55%)] hover:text-[hsl(0,0%,95%)] hover:bg-[hsl(225,12%,15%)]',
                sidebarCollapsed && 'justify-center px-2'
              )}
              title={sidebarCollapsed ? item.name : undefined}
            >
              <item.icon className={cn('h-4.5 w-4.5 flex-shrink-0', isActive && 'text-[hsl(250,87%,63%)]')} />
              {!sidebarCollapsed && <span>{item.name}</span>}
              {isActive && !sidebarCollapsed && (
                <Sparkles className="h-3 w-3 ml-auto text-[hsl(250,87%,63%)] opacity-60" />
              )}
            </Link>
          );
        })}

        {/* Settings Section */}
        <div className={cn('pt-4 mt-4 border-t border-[hsl(225,10%,18%)]', !sidebarCollapsed && 'px-2')}>
          {!sidebarCollapsed && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[hsl(225,10%,35%)]">
              Settings
            </span>
          )}
        </div>

        {settingsNavigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-[hsl(250,87%,63%)]/10 text-[hsl(250,87%,70%)] border border-[hsl(250,87%,63%)]/20'
                  : 'text-[hsl(225,10%,55%)] hover:text-[hsl(0,0%,95%)] hover:bg-[hsl(225,12%,15%)]',
                sidebarCollapsed && 'justify-center px-2'
              )}
              title={sidebarCollapsed ? item.name : undefined}
            >
              <item.icon className="h-4.5 w-4.5 flex-shrink-0" />
              {!sidebarCollapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-[hsl(225,10%,18%)] p-3 space-y-2">
        {/* User profile */}
        {session?.user && !sidebarCollapsed && (
          <div className="flex items-center gap-3 rounded-lg px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[hsl(250,87%,63%)] to-[hsl(330,81%,60%)] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {session.user.name?.charAt(0) || session.user.email?.charAt(0) || '?'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white truncate">
                {session.user.name || 'User'}
              </p>
              <p className="text-xs text-[hsl(225,10%,45%)] truncate">
                {session.user.email}
              </p>
            </div>
          </div>
        )}

        {/* Collapse and Sign Out */}
        <div className="flex items-center gap-1">
          <button
            onClick={toggleSidebar}
            className="flex-1 flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm text-[hsl(225,10%,45%)] hover:text-[hsl(0,0%,95%)] hover:bg-[hsl(225,12%,15%)] transition-colors"
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Collapse</span>
              </>
            )}
          </button>

          {!sidebarCollapsed && (
            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="flex items-center justify-center rounded-lg p-2 text-[hsl(225,10%,45%)] hover:text-[hsl(0,84%,60%)] hover:bg-[hsl(0,84%,60%)]/10 transition-colors"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
