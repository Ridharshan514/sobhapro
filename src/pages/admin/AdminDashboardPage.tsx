import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2,
  MessageSquare,
  TrendingUp,
  Plus,
  ArrowRight,
  Users,
  Activity,
  Clock,
  Loader2,
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { fetchRecentActivity } from '@/hooks/useActivityLog';
import AdminLayout from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Stats {
  totalProperties: number;
  totalEnquiries: number;
  newEnquiries: number;
  recentViews: number;
}

interface ActivityLog {
  id: string;
  user_email: string;
  action: string;
  details: string | null;
  created_at: string;
}

const getActionColor = (action: string) => {
  switch (action) {
    case 'LOGIN':
    case 'LOGOUT':
      return 'bg-blue-500/20 text-blue-400';
    case 'CREATE_PROPERTY':
    case 'CREATE_ADMIN':
      return 'bg-green-500/20 text-green-400';
    case 'UPDATE_PROPERTY':
    case 'UPDATE_ENQUIRY_STATUS':
      return 'bg-gold/20 text-gold';
    case 'DELETE_PROPERTY':
    case 'DELETE_ADMIN':
      return 'bg-destructive/20 text-destructive';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const formatAction = (action: string) => {
  return action.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
};

const formatTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalProperties: 0,
    totalEnquiries: 0,
    newEnquiries: 0,
    recentViews: 0,
  });
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingActivities, setIsLoadingActivities] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch properties count
        const { count: propertiesCount } = await supabase
          .from('properties')
          .select('*', { count: 'exact', head: true });

        // Fetch enquiries count
        const { count: enquiriesCount } = await supabase
          .from('enquiries')
          .select('*', { count: 'exact', head: true });

        // Fetch new enquiries count
        const { count: newEnquiriesCount } = await supabase
          .from('enquiries')
          .select('*', { count: 'exact', head: true })
          .eq('status', 'new');

        setStats({
          totalProperties: propertiesCount || 0,
          totalEnquiries: enquiriesCount || 0,
          newEnquiries: newEnquiriesCount || 0,
          recentViews: 0,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    const loadActivities = async () => {
      try {
        const data = await fetchRecentActivity(10);
        setActivities(data as ActivityLog[]);
      } catch (error) {
        console.error('Error loading activities:', error);
      } finally {
        setIsLoadingActivities(false);
      }
    };

    fetchStats();
    loadActivities();
  }, []);

  const statCards = [
    {
      title: 'Total Properties',
      value: stats.totalProperties,
      icon: Building2,
      color: 'bg-primary/10 text-primary',
      href: '/admin/properties',
    },
    {
      title: 'Total Enquiries',
      value: stats.totalEnquiries,
      icon: MessageSquare,
      color: 'bg-gold/10 text-gold',
      href: '/admin/enquiries',
    },
    {
      title: 'Pending Enquiries',
      value: stats.newEnquiries,
      icon: Users,
      color: 'bg-accent/10 text-accent',
      href: '/admin/enquiries',
    },
    {
      title: 'New Enquiries',
      value: stats.newEnquiries,
      icon: TrendingUp,
      color: 'bg-teal/10 text-teal',
      href: '/admin/enquiries',
    },
  ];

  const quickActions = [
    {
      title: 'Add New Property',
      description: 'List a new property on the platform',
      icon: Plus,
      href: '/admin/properties',
    },
    {
      title: 'View Enquiries',
      description: 'Check and respond to new enquiries',
      icon: MessageSquare,
      href: '/admin/enquiries',
    },
    {
      title: 'Manage Team',
      description: 'Manage admin users',
      icon: Users,
      href: '/admin/team',
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground lg:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-muted-foreground">
            Welcome back! Here's what's happening with your properties.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={stat.href}
                className="group block rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="mt-2 text-3xl font-bold text-foreground">
                      {isLoading ? '—' : stat.value.toLocaleString()}
                    </p>
                  </div>
                  <div className={`rounded-lg p-3 ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="mb-4 text-lg font-semibold text-foreground">
            Quick Actions
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <Link
                  to={action.href}
                  className="group flex items-center gap-4 rounded-xl border border-border/50 bg-card p-5 transition-all hover:border-primary/30 hover:shadow-lg"
                >
                  <div className="rounded-lg bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <action.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground">{action.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {action.description}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="rounded-xl border border-border/50 bg-card"
        >
          <div className="flex items-center justify-between border-b border-border/50 p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              <h2 className="font-semibold text-foreground">Recent Activity</h2>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              Live Feed
            </Badge>
          </div>

          {isLoadingActivities ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : activities.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Activity className="mb-4 h-12 w-12 text-muted-foreground/50" />
              <p className="text-muted-foreground">
                No activity logged yet. Actions will appear here as you manage the platform.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border/30">
              {activities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-4 transition-colors hover:bg-muted/5"
                >
                  <div className={`mt-0.5 rounded-lg px-2 py-1 text-xs font-medium ${getActionColor(activity.action)}`}>
                    {formatAction(activity.action)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">
                      {activity.details || 'No details available'}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      by {activity.user_email}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                    <Clock className="h-3 w-3" />
                    {formatTimeAgo(activity.created_at)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </AdminLayout>
  );
}
