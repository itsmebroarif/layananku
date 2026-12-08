import { createClient } from '@supabase/supabase-js'

const url = process.env.VUE_APP_SUPABASE_URL
const anonKey = process.env.VUE_APP_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  console.warn(
    '[Layananku] VUE_APP_SUPABASE_URL / VUE_APP_SUPABASE_ANON_KEY belum diisi. ' +
    'Salin .env.example menjadi .env dan isi kredensial Supabase Anda.'
  )
}

export const supabase = createClient(
  url || 'https://placeholder.supabase.co',
  anonKey || 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false
    }
  }
)

/** Ambil waktu server Supabase sebagai acuan kedaluwarsa. */
export async function fetchServerTime () {
  const { data, error } = await supabase.rpc('now_iso')
  if (!error && data) return new Date(data)
  // RPC fallback: gunakan header tanggal respons REST.
  try {
    const res = await fetch(`${url || ''}/rest/v1/`, { method: 'HEAD' })
    const dateHeader = res.headers.get('date')
    if (dateHeader) return new Date(dateHeader)
  } catch (e) { /* diabaikan */ }
  return new Date()
}
