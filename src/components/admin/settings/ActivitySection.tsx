import { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';
import { fetchRecentActivity } from '@/hooks/useActivityLog';
import type { Database } from '@/integrations/supabase/types';
import { format } from 'date-fns';

type ActivityLog = Database['public']['Tables']['activity_logs']['Row'];

export default function ActivitySection() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    const data = await fetchRecentActivity(15);
    setLogs(data);
    setLoading(false);
  };

  const actionColors: Record<string, string> = {
    LOGIN: 'bg-primary/10 text-primary',
    LOGOUT: 'bg-muted text-muted-foreground',
    CREATE_PROPERTY: 'bg-green-500/10 text-green-600',
    UPDATE_PROPERTY: 'bg-blue-500/10 text-blue-600',
    DELETE_PROPERTY: 'bg-destructive/10 text-destructive',
    UPDATE_ENQUIRY_STATUS: 'bg-amber-500/10 text-amber-600',
    CREATE_ADMIN: 'bg-primary/10 text-primary',
    DELETE_ADMIN: 'bg-destructive/10 text-destructive',
  };

  return (
    <section className="rounded-xl border border-border/50 bg-card p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
          <Activity className="h-5 w-5 text-muted-foreground" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
          <p className="text-sm text-muted-foreground">Your latest actions in the admin panel</p>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-lg bg-muted/50" />
          ))}
        </div>
      ) : logs.length === 0 ? (
        <p className="text-sm text-muted-foreground">No activity recorded yet.</p>
      ) : (
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
          {logs.map((log) => (
            <div key={log.id} className="flex items-start gap-3 rounded-lg border border-border/30 p-3">
              <span className={`mt-0.5 shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold uppercase ${actionColors[log.action] ?? 'bg-muted text-muted-foreground'}`}>
                {log.action.replace(/_/g, ' ')}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-foreground truncate">{log.details}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {log.user_email} · {format(new Date(log.created_at), 'MMM d, yyyy h:mm a')}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
