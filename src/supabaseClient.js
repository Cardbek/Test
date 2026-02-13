import { createClient } from '@supabase/supabase-js';

// Ці дані ти знайдеш у Supabase: Settings -> API
const supabaseUrl = 'https://bwfwyikefpeixbanguzv.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ3Znd5aWtlZnBlaXhiYW5ndXp2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDk5MzMzOSwiZXhwIjoyMDg2NTY5MzM5fQ.d5NVDlcMwme2qrtUs1AGqn48Jwm0DF4nzf1Wm0h9cks';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);