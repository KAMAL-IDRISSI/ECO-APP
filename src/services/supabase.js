import { createClient } from '@supabase/supabase-js'
import AsyncStorage from '@react-native-async-storage/async-storage'

const supabaseUrl = 'https://ojfpehzkwfturekkcqqo.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9qZnBlaHprd2Z0dXJla2tjcXFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0MjcyOTMsImV4cCI6MjA4MDAwMzI5M30.HxelxSTc-u1HoUaIJoY6epdTyA7UMfJMGAR5fiPWzGQ'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
  },
})
