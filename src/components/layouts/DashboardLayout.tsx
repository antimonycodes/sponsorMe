import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Briefcase, FileText, Building2, BarChart3, Settings, User,
  Bell, Search, Menu, X, LogOut, ChevronLeft, Bookmark, MessageSquare,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Avatar, Logo, Button } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/utils/cn';
import type { UserRole } from '@/types';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
  roles?: UserRole[];
}

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, href: '/dashboard' },
  { label: 'Jobs', icon: <Briefcase className="w-5 h-5" />, href: '/dashboard/jobs' },
  { label: 'Applications', icon: <FileText className="w-5 h-5" />, href: '/dashboard/applications', roles: ['seeker'] },
  { label: 'Saved Jobs', icon: <Bookmark className="w-5 h-5" />, href: '/dashboard/saved', roles: ['seeker'] },
  { label: 'Post Job', icon: <Briefcase className="w-5 h-5" />, href: '/dashboard/post-job', roles: ['employer'] },
  { label: 'Applicants', icon: <FileText className="w-5 h-5" />, href: '/dashboard/applicants', roles: ['employer'] },
  { label: 'Companies', icon: <Building2 className="w-5 h-5" />, href: '/dashboard/companies', roles: ['admin'] },
  { label: 'Users', icon: <User className="w-5 h-5" />, href: '/dashboard/users', roles: ['admin'] },
  { label: 'Messages', icon: <MessageSquare className="w-5 h-5" />, href: '/dashboard/messages' },
  { label: 'Notifications', icon: <Bell className="w-5 h-5" />, href: '/dashboard/notifications' },
  { label: 'Analytics', icon: <BarChart3 className="w-5 h-5" />, href: '/dashboard/analytics' },
  { label: 'Settings', icon: <Settings className="w-5 h-5" />, href: '/dashboard/settings' },
];

function Sidebar() {
  const user = useAuthStore((s) => s.user);
  const { sidebarCollapsed, toggleSidebarCollapse, sidebarOpen, setSidebarOpen } = useUIStore();
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);

  const filteredItems = navItems.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role))
  );

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <aside
        className={cn(
          'fixed top-0 left-0 h-full bg-white border-r border-border z-50 flex flex-col transition-all duration-300',
          sidebarCollapsed ? 'w-[72px]' : 'w-[260px]',
          'lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Header */}
        <div className={cn('h-16 flex items-center border-b border-border px-4', sidebarCollapsed ? 'justify-center' : 'justify-between')}>
          {!sidebarCollapsed && <Logo size="sm" />}
          <button
            onClick={toggleSidebarCollapse}
            className="hidden lg:flex p-1.5 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg transition-colors cursor-pointer"
          >
            <ChevronLeft className={cn('w-4 h-4 transition-transform', sidebarCollapsed && 'rotate-180')} />
          </button>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 text-text-muted hover:text-text-primary cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {filteredItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === '/dashboard'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                  sidebarCollapsed && 'justify-center px-0',
                  isActive
                    ? 'bg-accent-light text-accent'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                )
              }
            >
              {item.icon}
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* User section */}
        <div className={cn('border-t border-border p-3', sidebarCollapsed && 'flex justify-center')}>
          {sidebarCollapsed ? (
            <button onClick={handleLogout} className="p-2 text-text-muted hover:text-danger rounded-lg cursor-pointer">
              <LogOut className="w-5 h-5" />
            </button>
          ) : (
            <div className="flex items-center gap-3 px-2 py-2">
              <Avatar name={user?.name || 'User'} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">{user?.name}</p>
                <p className="text-xs text-text-muted truncate capitalize">{user?.role}</p>
              </div>
              <button onClick={handleLogout} className="p-1.5 text-text-muted hover:text-danger rounded-lg cursor-pointer">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

function Topbar() {
  const user = useAuthStore((s) => s.user);
  const { sidebarCollapsed, setSidebarOpen } = useUIStore();
  const location = useLocation();

  const pageTitle = (() => {
    const path = location.pathname.split('/').pop();
    if (path === 'dashboard') return 'Dashboard';
    return (path || 'Dashboard').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  })();

  return (
    <header className={cn(
      'sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-border flex items-center gap-4 px-6 transition-all',
      sidebarCollapsed ? 'lg:pl-[96px]' : 'lg:pl-[284px]'
    )}>
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden p-2 text-text-muted hover:text-text-primary cursor-pointer"
      >
        <Menu className="w-5 h-5" />
      </button>

      <h1 className="text-lg font-semibold text-text-primary">{pageTitle}</h1>

      <div className="flex-1" />

      <div className="hidden sm:flex items-center relative">
        <Search className="absolute left-3 w-4 h-4 text-text-muted" />
        <input
          type="text"
          placeholder="Search..."
          className="h-9 pl-9 pr-4 w-56 bg-surface-hover rounded-lg text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent border border-transparent"
        />
      </div>

      <Link to="/dashboard/notifications" className="relative p-2 text-text-muted hover:text-text-primary hover:bg-surface-hover rounded-lg transition-colors">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
      </Link>

      <div className="flex items-center gap-2 pl-2 border-l border-border ml-1">
        <Avatar name={user?.name || 'User'} size="sm" />
        <div className="hidden md:block">
          <p className="text-sm font-medium text-text-primary">{user?.name}</p>
        </div>
      </div>
    </header>
  );
}

export function DashboardLayout() {
  const { sidebarCollapsed } = useUIStore();

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Sidebar />
      <Topbar />
      <main className={cn(
        'transition-all duration-300 p-6 lg:p-8',
        sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[260px]'
      )}>
        <Outlet />
      </main>
    </div>
  );
}
