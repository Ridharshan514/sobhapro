import { useState, useEffect, useCallback } from 'react';
import { Bell } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { User } from '@supabase/supabase-js';

interface NotificationSectionProps {
  user: User | null;
}

export default function NotificationSection({ user }: NotificationSectionProps) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [prefs, setPrefs] = useState({
    notify_new_enquiry: true,
    notify_property_update: true,
    notify_newsletter_signup: false,
  });

  const fetchPrefs = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data } = await supabase
      .from('notification_preferences')
      .select('notify_new_enquiry, notify_property_update, notify_newsletter_signup')
      .eq('user_id', user.id)
      .maybeSingle();

    if (data) {
      setPrefs({
        notify_new_enquiry: data.notify_new_enquiry,
        notify_property_update: data.notify_property_update,
        notify_newsletter_signup: data.notify_newsletter_signup,
      });
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    if (user) fetchPrefs();
  }, [user, fetchPrefs]);

  const handleToggle = async (key: keyof typeof prefs, value: boolean) => {
    if (!user) return;
    const updated = { ...prefs, [key]: value };
    setPrefs(updated);

    // Upsert preferences
    const { error } = await supabase
      .from('notification_preferences')
      .upsert(
        { user_id: user.id, ...updated },
        { onConflict: 'user_id' }
      );

    if (error) {
      setPrefs(prev => ({ ...prev, [key]: !value })); // revert
      toast({ title: 'Error', description: 'Failed to update preference.', variant: 'destructive' });
    }
  };

  const toggleItems = [
    { key: 'notify_new_enquiry' as const, label: 'New Enquiries', desc: 'Get notified when a new enquiry is submitted' },
    { key: 'notify_property_update' as const, label: 'Property Updates', desc: 'Get notified when properties are added or modified' },
    { key: 'notify_newsletter_signup' as const, label: 'Newsletter Signups', desc: 'Get notified when someone subscribes to the newsletter' },
  ];

  return (
    <section className="rounded-xl border border-border/50 bg-card p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
          <Bell className="h-5 w-5 text-accent-foreground" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          <p className="text-sm text-muted-foreground">Choose which email alerts you receive</p>
        </div>
      </div>
      <div className="space-y-4">
        {toggleItems.map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between gap-4 rounded-lg border border-border/30 p-4">
            <div>
              <Label className="text-sm font-medium">{label}</Label>
              <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
            </div>
            <Switch
              checked={prefs[key]}
              onCheckedChange={(v) => handleToggle(key, v)}
              disabled={loading}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
