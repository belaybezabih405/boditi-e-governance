import { createClient } from '@supabase/supabase-js';

// Using placeholders to prevent initialization crashes if environment variables are missing
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Office = {
  id: string;
  slug: string;
  available_days: number[];
};

export type Contact = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  created_at: string;
};

export type Appointment = {
  id: string;
  contact_id: string;
  office_slug: string;
  appointment_date: string;
  reason: string;
  status: string;
  created_at: string;
  contacts?: Contact;
};
