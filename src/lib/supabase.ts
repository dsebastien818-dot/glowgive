import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export type Conversation = {
  id: string;
  email: string;
  name: string;
  subject: string | null;
  created_at: string;
  updated_at: string;
  status: "open" | "closed";
  unread: boolean;
};

export type Message = {
  id: string;
  conversation_id: string;
  content: string;
  sender: "client" | "admin";
  created_at: string;
};
