import AdminLayout from '@/components/admin/AdminLayout';
import { useAuth } from '@/hooks/useAuth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProfileSection from '@/components/admin/settings/ProfileSection';
import PasswordSection from '@/components/admin/settings/PasswordSection';
import NotificationSection from '@/components/admin/settings/NotificationSection';
import ActivitySection from '@/components/admin/settings/ActivitySection';
import ThemeSection from '@/components/admin/settings/ThemeSection';
import SessionSection from '@/components/admin/settings/SessionSection';

export default function AdminSettingsPage() {
  const { user, session } = useAuth();

  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground lg:text-3xl">Settings</h1>
          <p className="mt-1 text-muted-foreground">Manage your profile, security, and preferences</p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="notifications">Alerts</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <ProfileSection user={user} />
            <ThemeSection />
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <PasswordSection user={user} />
            <SessionSection user={user} session={session} />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationSection user={user} />
          </TabsContent>

          <TabsContent value="activity">
            <ActivitySection />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
