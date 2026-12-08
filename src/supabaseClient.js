import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rsaizkzpannxpxpuunwn.supabase.co';
const supabaseAnonKey = 'sb_publishable_4ZjRB9PSs_MD9k1uPSd-5g_fZ64Z_4P';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
