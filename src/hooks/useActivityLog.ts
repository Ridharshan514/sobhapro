import { supabase } from '@/integrations/supabase/client';

export type ActivityAction = 
  | 'LOGIN' 
  | 'LOGOUT'
  | 'CREATE_PROPERTY' 
  | 'UPDATE_PROPERTY' 
  | 'DELETE_PROPERTY'
  | 'UPDATE_ENQUIRY_STATUS'
  | 'DELETE_ENQUIRY'
  | 'CREATE_ADMIN'
  | 'DELETE_ADMIN';

interface LogActivityParams {
  userEmail: string;
  action: ActivityAction;
  details: string;
}

export async function logActivity({ userEmail, action, details }: LogActivityParams) {
  try {
    const { error } = await supabase
      .from('activity_logs')
      .insert({
        user_email: userEmail,
        action,
        details,
      });

    if (error) {
      console.error('Failed to log activity:', error);
    }
  } catch (err) {
    console.error('Error logging activity:', err);
  }
}

export async function fetchRecentActivity(limit: number = 10) {
  try {
    const { data, error } = await supabase
      .from('activity_logs')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Failed to fetch activity logs:', error);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Error fetching activity logs:', err);
    return [];
  }
}
