import React, { ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
  LayoutDashboard,
  Brain,
  Users,
  BarChart3,
  Settings,
  LogOut,
  BookOpen,
  Zap,
  Activity,
  TrendingUp,
  Code
} from 'lucide-react';

interface AdminLayoutProps {
  children: ReactNode;
}

interface PageProps {
  auth: {
    user: {
      id: number;
      name: string;
      email: string;
    };
  };
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { auth } = usePage<PageProps>().props;

  const navigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, current: false },
    { name: 'AI Generation', href: '/admin/ai-generation', icon: Brain, current: false },
    { name: 'API Testing', href: '/admin/api-testing', icon: Code, current: false },
    { name: 'Users', href: '/admin/users', icon: Users, current: false },
    { name: 'Analytics', href: '/admin/analytics', icon: BarChart3, current: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-sm border-r border-gray-200">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 shrink-0 items-center px-6">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-md bg-amber-600 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-gray-800">Page Master</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-1 flex-col px-4 py-4">
            <ul role="list" className="flex flex-1 flex-col gap-y-1">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={`
                      group flex gap-x-3 rounded-md p-3 text-sm leading-6 font-medium
                      ${window.location.pathname === item.href
                        ? 'bg-amber-50 text-amber-700 border-r-2 border-amber-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }
                    `}
                  >
                    <item.icon
                      className={`
                        h-5 w-5 shrink-0
                        ${window.location.pathname === item.href
                          ? 'text-amber-600'
                          : 'text-gray-400 group-hover:text-gray-600'
                        }
                      `}
                      aria-hidden="true"
                    />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* User menu */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded-md bg-amber-600 flex items-center justify-center">
                <span className="text-sm font-medium text-white">
                  {auth.user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {auth.user.name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {auth.user.email}
                </p>
              </div>
              <Link
                href="/logout"
                method="post"
                className="text-gray-400 hover:text-gray-600"
              >
                <LogOut className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="pl-64">
        <main>
          {/* Page content */}
          {children}
        </main>
      </div>
    </div>
  );
}
