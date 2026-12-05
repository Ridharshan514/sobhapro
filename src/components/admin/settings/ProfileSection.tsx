import { useState, useEffect, useCallback } from 'react';
import { User as UserIcon, Save } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { User } from '@supabase/supabase-js';

interface ProfileSectionProps {
  user: User | null;
}

export default function ProfileSection({ user }: ProfileSectionProps) {
  const { toast } = useToast();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchProfile = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data } = await supabase
      .from('profiles')
      .select('full_name')
      .eq('user_id', user.id)
      .maybeSingle();
    if (data) setFullName(data.full_name ?? '');
    setLoading(false);
  }, [user]);

  useEffect(() => {
    if (user) {
      setEmail(user.email ?? '');
      fetchProfile();
    }
  }, [user, fetchProfile]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    const trimmed = fullName.trim();
    if (trimmed.length > 100) {
      toast({ title: 'Name too long', description: 'Max 100 characters.', variant: 'destructive' });
      setSaving(false);
      return;
    }
    const { error } = await supabase.from('profiles').update({ full_name: trimmed }).eq('user_id', user.id);
    toast(error
      ? { title: 'Error', description: 'Failed to update profile.', variant: 'destructive' }
      : { title: 'Profile updated', description: 'Your profile has been saved.' }
    );
    setSaving(false);
  };

  return (
    <section className="rounded-xl border border-border/50 bg-card p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <UserIcon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Profile</h2>
          <p className="text-sm text-muted-foreground">Update your personal information</p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" value={email} disabled className="bg-muted/50 cursor-not-allowed" />
          <p className="text-xs text-muted-foreground">Email cannot be changed</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your full name" maxLength={100} disabled={loading} />
        </div>
      </div>
      <Button onClick={handleSave} disabled={saving || loading} className="gap-2">
        <Save className="h-4 w-4" />
        {saving ? 'Saving...' : 'Save Profile'}
      </Button>
    </section>
  );
}
