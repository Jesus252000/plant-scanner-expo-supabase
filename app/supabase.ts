import { createClient } from '@supabase/supabase-js';

// Tu URL construida automáticamente con tu ID
const supabaseUrl = 'https://sahrzgipvmyoablejjfs.supabase.co';


// REEMPLAZA ESTO: Pega aquí adentro la llave larga que copiaste de la pestaña "Publishable key" (la que empieza por sb_publishable_)
const supabaseAnonKey = 'sb_publishable_pVXVk5V0nXlgYpxQ5zjfSg_aKWkzkRz'; 

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
