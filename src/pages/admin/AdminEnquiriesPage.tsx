import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Search,
  Mail,
  Phone,
  MapPin,
  Clock,
  Loader2,
  Trash2,
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { logActivity } from '@/hooks/useActivityLog';
import AdminLayout from '@/components/admin/AdminLayout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { Database } from '@/integrations/supabase/types';

type Enquiry = Database['public']['Tables']['enquiries']['Row'];

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const { toast } = useToast();
  const { user } = useAuth();

  const fetchEnquiries = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setEnquiries(data || []);
    } catch (error) {
      console.error('Error fetching enquiries:', error);
      toast({
        title: 'Error',
        description: 'Failed to load enquiries.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const deleteEnquiry = async (id: string, enquiryName: string) => {
    try {
      const { error } = await supabase.from('enquiries').delete().eq('id', id);
      if (error) throw error;

      await logActivity({
        userEmail: user?.email || 'Unknown',
        action: 'DELETE_ENQUIRY',
        details: `Deleted enquiry from ${enquiryName}`,
      });

      setEnquiries(enquiries.filter((e) => e.id !== id));
      toast({ title: 'Deleted', description: 'Enquiry has been removed.' });
    } catch (error) {
      console.error('Error deleting enquiry:', error);
      toast({ title: 'Error', description: 'Failed to delete enquiry.', variant: 'destructive' });
    }
  };

  const updateStatus = async (id: string, newStatus: 'new' | 'contacted' | 'closed', enquiryName: string) => {
    try {
      const { error } = await supabase
        .from('enquiries')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;

      // Log the activity
      await logActivity({
        userEmail: user?.email || 'Unknown',
        action: 'UPDATE_ENQUIRY_STATUS',
        details: `Updated enquiry from ${enquiryName} to status: ${newStatus}`,
      });

      setEnquiries(
        enquiries.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
      );

      toast({
        title: 'Status Updated',
        description: `Enquiry marked as ${newStatus}.`,
      });
    } catch (error) {
      console.error('Error updating status:', error);
      toast({
        title: 'Error',
        description: 'Failed to update status.',
        variant: 'destructive',
      });
    }
  };

  const getStatusBadge = (status: string | null) => {
    switch (status) {
      case 'new':
        return <Badge className="bg-primary/20 text-primary">New</Badge>;
      case 'contacted':
        return <Badge className="bg-gold/20 text-gold">Contacted</Badge>;
      case 'closed':
        return <Badge className="bg-muted text-muted-foreground">Closed</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.message.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || e.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground lg:text-3xl">
            Enquiry Management
          </h1>
          <p className="mt-1 text-muted-foreground">
            View and manage contact form submissions
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search enquiries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="contacted">Contacted</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Enquiries List */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-border/50 bg-card py-20 text-center">
            <MessageSquare className="mb-4 h-12 w-12 text-muted-foreground/50" />
            <p className="text-muted-foreground">
              {searchQuery || statusFilter !== 'all'
                ? 'No enquiries match your filters.'
                : 'No enquiries yet. They will appear here when submitted.'}
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filteredEnquiries.map((enquiry, index) => (
              <motion.div
                key={enquiry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-xl border border-border/50 bg-card p-5 transition-all hover:border-primary/20"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  {/* Main Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-semibold text-foreground">
                        {enquiry.name}
                      </h3>
                      {getStatusBadge(enquiry.status)}
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Mail className="h-4 w-4" />
                        <a
                          href={`mailto:${enquiry.email}`}
                          className="hover:text-primary"
                        >
                          {enquiry.email}
                        </a>
                      </div>
                      {enquiry.phone && (
                        <div className="flex items-center gap-1.5">
                          <Phone className="h-4 w-4" />
                          <a
                            href={`tel:${enquiry.phone}`}
                            className="hover:text-primary"
                          >
                            {enquiry.phone}
                          </a>
                        </div>
                      )}
                      {enquiry.jurisdiction && (
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" />
                          <span>{enquiry.jurisdiction}</span>
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-foreground">{enquiry.message}</p>

                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {formatDate(enquiry.created_at)}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-shrink-0 items-center gap-2">
                    <Select
                      value={enquiry.status || 'new'}
                      onValueChange={(value) =>
                        updateStatus(
                          enquiry.id,
                          value as 'new' | 'contacted' | 'closed',
                          enquiry.name
                        )
                      }
                    >
                      <SelectTrigger className="w-[130px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="contacted">Contacted</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                    <button
                      onClick={() => {
                        if (window.confirm(`Delete enquiry from ${enquiry.name}?`)) {
                          deleteEnquiry(enquiry.id, enquiry.name);
                        }
                      }}
                      className="rounded-lg border border-destructive/30 p-2 text-destructive hover:bg-destructive/10 transition-colors"
                      title="Delete enquiry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
