"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Monitor, Image as ImageIcon, ListVideo, CalendarClock } from "lucide-react";

export default function TeamLayoutClient({
  children,
  teamSlug,
}: {
  children: ReactNode;
  teamSlug: string;
}) {
  const pathname = usePathname();

  if (pathname.endsWith("/login")) {
    return <>{children}</>;
  }

  const navItems = [
    { name: "Dashboard", href: `/customer/${teamSlug}/dashboard`, icon: LayoutDashboard },
    { name: "Displays", href: `/customer/${teamSlug}/displays`, icon: Monitor },
    { name: "Assets", href: `/customer/${teamSlug}/assets`, icon: ImageIcon },
    { name: "Playlists", href: `/customer/${teamSlug}/playlists`, icon: ListVideo },
    { name: "Schedules", href: `/customer/${teamSlug}/schedules`, icon: CalendarClock },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col flex-shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-blue-900">NuExis</h1>
        </div>
        <nav className="p-4 flex-1 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-200">
          <div className="text-sm text-gray-500 mb-2 truncate px-2">Team: {teamSlug}</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
