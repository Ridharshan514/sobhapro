import { useState } from 'react';
import { Shield, LogOut } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import type { User, Session } from '@supabase/supabase-js';

interface SessionSectionProps {
  user: User | null;
  session: Session | null;
}

export default function SessionSection({ user, session }: SessionSectionProps) {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOutAll = async () => {
    setSigningOut(true);
    const { error } = await supabase.auth.signOut({ scope: 'global' });
    if (error) {
      toast({ title: 'Error', description: 'Failed to sign out from all devices.', variant: 'destructive' });
      setSigningOut(false);
    } else {
      toast({ title: 'Signed out', description: 'You have been signed out from all devices.' });
      navigate('/portal/auth');
    }
  };

  const lastSignIn = user?.last_sign_in_at
    ? format(new Date(user.last_sign_in_at), 'MMM d, yyyy h:mm a')
    : 'Unknown';

  const sessionExpiry = session?.expires_at
    ? format(new Date(session.expires_at * 1000), 'MMM d, yyyy h:mm a')
    : 'Unknown';

  return (
    <section className="rounded-xl border border-border/50 bg-card p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Shield className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Session Management</h2>
          <p className="text-sm text-muted-foreground">View and manage your active sessions</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-lg border border-border/30 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Current Session</span>
            <span className="rounded bg-green-500/10 px-2 py-0.5 text-xs font-medium text-green-600">Active</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div>
              <span className="font-medium text-foreground/70">Last sign in:</span>
              <p>{lastSignIn}</p>
            </div>
            <div>
              <span className="font-medium text-foreground/70">Session expires:</span>
              <p>{sessionExpiry}</p>
            </div>
          </div>
        </div>
      </div>

      <Button
        variant="outline"
        onClick={handleSignOutAll}
        disabled={signingOut}
        className="gap-2 border-destructive/30 text-destructive hover:bg-destructive/10"
      >
        <LogOut className="h-4 w-4" />
        {signingOut ? 'Signing out...' : 'Sign Out All Devices'}
      </Button>
    </section>
  );
}
