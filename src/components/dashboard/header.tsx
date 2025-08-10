'use client';

import { usePathname } from 'next/navigation';
import { Search, Bell, Command } from 'lucide-react';

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/workflows': 'Workflows',
  '/runs': 'Runs',
  '/analytics': 'Analytics',
  '/templates': 'Templates',
  '/settings': 'Settings',
  '/settings/team': 'Team Management',
  '/settings/api-keys': 'API Keys',
};

export function Header() {
  const pathname = usePathname();

  const title = Object.entries(pageTitles).find(([path]) =>
    pathname === path || (path !== '/' && pathname.startsWith(path + '/'))
  )?.[1] || 'FlowCraft';

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-[hsl(225,10%,18%)] bg-[hsl(225,14%,9%)]/80 backdrop-blur-xl">
      <div className="flex h-full items-center justify-between px-6">
        {/* Page Title */}
        <div>
          <h1 className="text-lg font-semibold text-white">{title}</h1>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <button className="flex items-center gap-2 rounded-lg border border-[hsl(225,10%,18%)] bg-[hsl(225,12%,10%)] px-3 py-1.5 text-sm text-[hsl(225,10%,42%)] hover:border-[hsl(225,10%,25%)] hover:text-[hsl(225,10%,55%)] transition-colors w-64">
            <Search className="h-3.5 w-3.5" />
            <span>Search workflows...</span>
            <kbd className="ml-auto flex items-center gap-0.5 rounded border border-[hsl(225,10%,18%)] bg-[hsl(225,12%,13%)] px-1.5 py-0.5 text-[10px] text-[hsl(225,10%,40%)]">
              <Command className="h-2.5 w-2.5" />K
            </kbd>
          </button>

          {/* Notifications */}
          <button className="relative flex items-center justify-center rounded-lg p-2 text-[hsl(225,10%,45%)] hover:text-[hsl(0,0%,95%)] hover:bg-[hsl(225,12%,15%)] transition-colors">
            <Bell className="h-4.5 w-4.5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[hsl(250,87%,63%)]" />
          </button>
        </div>
      </div>
    </header>
  );
}
