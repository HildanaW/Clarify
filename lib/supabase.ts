import { createClient } from '@supabase/supabase-js'

// Check if we're in a browser environment
const isBrowser = typeof window !== 'undefined'

// Get environment variables with fallbacks
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

// Create a mock client for development/testing
const createMockSupabaseClient = () => {
  console.warn('⚠️ Using mock Supabase client. Please set up real Supabase credentials for full functionality.')
  
  return {
    auth: {
      signUp: async (params: any) => {
        console.log('Mock signUp called with:', params)
        return { data: { user: { id: 'mock-user-id' } }, error: null }
      },
      signInWithPassword: async (params: any) => {
        console.log('Mock signInWithPassword called with:', params)
        return { data: { user: { id: 'mock-user-id' } }, error: null }
      },
      signInWithOAuth: async (params: any) => {
        console.log('Mock signInWithOAuth called with:', params)
        // Simulate OAuth redirect
        if (isBrowser) {
          alert('Mock OAuth: This would redirect to ' + params.provider + ' in production')
        }
        return { data: null, error: null }
      },
      signOut: async () => {
        console.log('Mock signOut called')
        return { error: null }
      },
      getUser: async () => {
        console.log('Mock getUser called')
        return { data: { user: null }, error: null }
      }
    },
    from: (table: string) => ({
      select: () => ({
        eq: () => ({
          single: async () => ({ data: null, error: null })
        })
      }),
      insert: async (data: any) => {
        console.log('Mock insert called for table:', table, 'with data:', data)
        return { data: null, error: null }
      },
      update: async (data: any) => ({
        eq: async () => ({ data: null, error: null })
      })
    })
  }
}

// Only create real client if we have valid credentials
const createSupabaseClient = () => {
  // Check for placeholder or invalid credentials
  const isPlaceholderUrl = supabaseUrl === 'https://placeholder.supabase.co' || 
                          supabaseUrl === 'YOUR_ACTUAL_URL' ||
                          supabaseUrl.includes('YOUR_ACTUAL')
  const isPlaceholderKey = supabaseAnonKey === 'placeholder-key' || 
                          supabaseAnonKey === 'YOUR_ACTUAL_KEY' ||
                          supabaseAnonKey.includes('YOUR_ACTUAL')
  
  if (isPlaceholderUrl || isPlaceholderKey) {
    return createMockSupabaseClient()
  }

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  })
}

export const supabase = createSupabaseClient()

// Server-side client with service role key for admin operations
export const createServerSupabaseClient = () => {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceRoleKey) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for server-side operations')
  }
  
  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  })
} 