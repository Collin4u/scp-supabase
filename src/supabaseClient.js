// Centralized Supabase client
import { createClient } from '@supabase/supabase-js';

// Vite exposes env vars via import.meta.env
const supabaseUrl = "https://xqxqjjtglldewvatqoig.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhxeHFqanRnbGxkZXd2YXRxb2lnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwNjYyMjAsImV4cCI6MjA3NzY0MjIyMH0.QPQkG9EkLbfbK9FFLpNAI_2gOD2IR4rOKeqqqsb0rAo";

// Create a single client for your app
export const supabase = createClient(supabaseUrl, supabaseKey);

// Helpers used by Admin auth (optional emailless “magic link” or OAuth could be added later)
// For this tutorial we’ll use anon reads + “temporary” login via supabase.auth.signInWithPassword.
// Create a test user in Supabase Auth for admin access.