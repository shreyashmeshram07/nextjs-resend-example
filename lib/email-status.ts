import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, {
  auth: { persistSession: false },
});

export async function markUndeliverable(email: string, reason: 'bounce' | 'complaint') {
  const { error } = await supabase
    .from('undeliverable_emails')
    .upsert({ email: email.toLowerCase(), reason }, { onConflict: 'email' });
  if (error) throw error;
}

export async function isUndeliverable(email: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('undeliverable_emails')
    .select('email')
    .eq('email', email.toLowerCase())
    .maybeSingle();
  if (error) throw error;
  return data !== null;
}
