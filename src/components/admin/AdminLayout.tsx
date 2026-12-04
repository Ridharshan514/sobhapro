import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Building2,
  MessageSquare,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  Users,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { logActivity } from '@/hooks/useActivityLog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const getNavItems = (isSuperAdmin: boolean) => {
  const items = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/properties', label: 'Properties', icon: Building2 },
    { href: '/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
  ];

  // Add Team link only for Super Admin
  if (isSuperAdmin) {
    items.push({ href: '/admin/team', label: 'Team', icon: Users });
  }

  items.push({ href: '/admin/settings', label: 'Settings', icon: Settings });

  return items;
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut, user, isSuperAdmin } = useAuth();

  const navItems = getNavItems(isSuperAdmin);

  const handleLogout = async () => {
    // Log the logout activity before signing out
    if (user?.email) {
      await logActivity({
        userEmail: user.email,
        action: 'LOGOUT',
        details: 'Admin logged out of the system',
      });
    }
    await signOut();
    navigate('/portal/auth');
  };

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <motion.aside
      initial={mobile ? { x: -280 } : false}
      animate={mobile ? { x: 0 } : false}
      exit={mobile ? { x: -280 } : undefined}
      className={cn(
        'fixed left-0 top-0 z-40 h-screen border-r border-border/50',
        'bg-sidebar/95 backdrop-blur-xl',
        mobile ? 'w-[280px]' : collapsed ? 'w-[70px]' : 'w-[280px]',
        'transition-all duration-300 ease-in-out',
        !mobile && 'hidden lg:block'
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-border/50 px-4">
        <Link to="/admin/dashboard" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Building2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <AnimatePresence>
            {(!collapsed || mobile) && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="font-display text-lg font-semibold text-foreground"
              >
                SobhaPro
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
        {!mobile && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="h-8 w-8"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 p-3">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => mobile && setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                'hover:bg-accent/10',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground',
                item.label === 'Team' && 'border-l-2 border-gold/50'
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              <AnimatePresence>
                {(!collapsed || mobile) && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* User & Logout */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-border/50 p-3">
        <div className={cn('mb-3', collapsed && !mobile && 'hidden')}>
          <p className="text-xs text-muted-foreground">Logged in as</p>
          <p className="truncate text-sm font-medium text-foreground">
            {user?.email}
          </p>
          {isSuperAdmin && (
            <span className="mt-1 inline-block rounded bg-gold/20 px-2 py-0.5 text-xs text-gold">
              Super Admin
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          onClick={handleLogout}
          className={cn(
            'w-full justify-start gap-3 text-destructive hover:bg-destructive/10 hover:text-destructive',
            collapsed && !mobile && 'justify-center'
          )}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          <AnimatePresence>
            {(!collapsed || mobile) && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </div>
    </motion.aside>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm lg:hidden"
            />
            <Sidebar mobile />
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main
        className={cn(
          'min-h-screen transition-all duration-300',
          collapsed ? 'lg:pl-[70px]' : 'lg:pl-[280px]'
        )}
      >
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border/50 bg-background/95 px-4 backdrop-blur-xl lg:px-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="font-display text-lg font-semibold text-foreground">
              Admin Panel
            </h1>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-6">{children}</div>
      </main>
    </div>
  );
}
