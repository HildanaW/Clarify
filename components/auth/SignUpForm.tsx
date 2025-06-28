'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { supabase } from '@/lib/supabase'
import { validateUserData, sanitizeInput, logSecurityEvent } from '@/lib/security'
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, Shield } from 'lucide-react'
import DataConsentModal from '../security/DataConsentModal'

const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  fullName: z.string().min(2, 'Full name is required'),
  major: z.string().optional(),
  graduationYear: z.number().min(new Date().getFullYear()).max(new Date().getFullYear() + 10),
  university: z.string().min(1, 'University is required'),
})

type SignUpFormData = z.infer<typeof signUpSchema>

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [showConsentModal, setShowConsentModal] = useState(false)
  const [pendingFormData, setPendingFormData] = useState<SignUpFormData | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  })

  const onSubmit = async (data: SignUpFormData) => {
    setLoading(true)
    setError(null)

    try {
      if (!supabase) {
        throw new Error('Supabase is not configured. Please check your environment variables.')
      }

      // Security validation
      const validation = validateUserData(data)
      if (!validation.success) {
        throw new Error(validation.error)
      }

      // Sanitize inputs
      const sanitizedData = {
        ...data,
        fullName: sanitizeInput(data.fullName),
        major: data.major ? sanitizeInput(data.major) : '',
        university: sanitizeInput(data.university)
      }

      // Check if university email domain is valid
      const emailDomain = sanitizedData.email.split('@')[1]
      const universityDomain = sanitizedData.university.toLowerCase().replace(/\s+/g, '') + '.edu'
      
      if (!emailDomain.includes(universityDomain.replace('.edu', ''))) {
        throw new Error('Please use your university email address')
      }

      // Store form data and show consent modal
      setPendingFormData(sanitizedData)
      setShowConsentModal(true)
      setLoading(false)

    } catch (err: any) {
      setError(err.message)
      setLoading(false)
      logSecurityEvent('signup_validation_error', { error: err.message })
    }
  }

  const handleConsentAccept = async () => {
    if (!pendingFormData) return

    setLoading(true)
    try {
      // Sign up with Supabase
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: pendingFormData.email,
        password: pendingFormData.password,
        options: {
          data: {
            full_name: pendingFormData.fullName,
            major: pendingFormData.major,
            graduation_year: pendingFormData.graduationYear,
            university: pendingFormData.university,
            data_sharing_consent: true,
          }
        }
      })

      if (authError) throw authError

      if (authData.user) {
        // Create user profile in our users table
        const { error: profileError } = await supabase
          .from('users')
          .insert({
            id: authData.user.id,
            email: pendingFormData.email,
            full_name: pendingFormData.fullName,
            major: pendingFormData.major,
            graduation_year: pendingFormData.graduationYear,
            university_id: pendingFormData.university,
            onboarding_complete: false,
            data_sharing_consent: true,
          })

        if (profileError) throw profileError

        logSecurityEvent('user_signup_success', { 
          userId: authData.user.id,
          university: pendingFormData.university,
          dataSharingConsent: true
        })
      }

      setSuccess(true)
      setShowConsentModal(false)
    } catch (err: any) {
      setError(err.message)
      logSecurityEvent('signup_error', { error: err.message })
    } finally {
      setLoading(false)
    }
  }

  const handleConsentDecline = async () => {
    if (!pendingFormData) return

    setLoading(true)
    try {
      // Sign up with Supabase (without data sharing consent)
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: pendingFormData.email,
        password: pendingFormData.password,
        options: {
          data: {
            full_name: pendingFormData.fullName,
            major: pendingFormData.major,
            graduation_year: pendingFormData.graduationYear,
            university: pendingFormData.university,
            data_sharing_consent: false,
          }
        }
      })

      if (authError) throw authError

      if (authData.user) {
        // Create user profile in our users table
        const { error: profileError } = await supabase
          .from('users')
          .insert({
            id: authData.user.id,
            email: pendingFormData.email,
            full_name: pendingFormData.fullName,
            major: pendingFormData.major,
            graduation_year: pendingFormData.graduationYear,
            university_id: pendingFormData.university,
            onboarding_complete: false,
            data_sharing_consent: false,
          })

        if (profileError) throw profileError

        logSecurityEvent('user_signup_success', { 
          userId: authData.user.id,
          university: pendingFormData.university,
          dataSharingConsent: false
        })
      }

      setSuccess(true)
      setShowConsentModal(false)
    } catch (err: any) {
      setError(err.message)
      logSecurityEvent('signup_error', { error: err.message })
    } finally {
      setLoading(false)
    }
  }

  const handleSocialLogin = async (provider: 'google' | 'apple') => {
    setLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          }
        }
      })

      if (error) throw error

      logSecurityEvent('social_login_attempt', { provider })
    } catch (err: any) {
      setError(`Failed to sign in with ${provider}: ${err.message}`)
      logSecurityEvent('social_login_error', { provider, error: err.message })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="text-center p-6">
        <div className="text-green-600 text-6xl mb-4">✓</div>
        <h2 className="text-2xl font-bold mb-2">Check your email!</h2>
        <p className="text-gray-600">
          We've sent you a confirmation link. Please check your email and click the link to verify your account.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
        <div className="flex items-center justify-center mb-4">
          <Shield className="h-6 w-6 text-blue-600 mr-2" />
          <h2 className="text-2xl font-bold text-center">Create Account</h2>
        </div>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Social Login Buttons */}
        <div className="mb-6 space-y-3">
          <button
            onClick={() => handleSocialLogin('google')}
            disabled={loading}
            className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <button
            onClick={() => handleSocialLogin('apple')}
            disabled={loading}
            className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-black text-sm font-medium text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            Continue with Apple
          </button>
        </div>

        {/* Divider */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with email</span>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                {...register('fullName')}
                type="text"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your full name"
              />
            </div>
            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              University Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                {...register('email')}
                type="email"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="student@university.edu"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              University
            </label>
            <div className="relative">
              <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                {...register('university')}
                type="text"
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Augustana College"
              />
            </div>
            {errors.university && (
              <p className="text-red-500 text-sm mt-1">{errors.university.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Major (Optional)
            </label>
            <input
              {...register('major')}
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Computer Science"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expected Graduation Year
            </label>
            <input
              {...register('graduationYear', { valueAsNumber: true })}
              type="number"
              min={new Date().getFullYear()}
              max={new Date().getFullYear() + 10}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="2028"
            />
            {errors.graduationYear && (
              <p className="text-red-500 text-sm mt-1">{errors.graduationYear.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Create a password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-gray-600">
          Already have an account?{' '}
          <a href="/login" className="text-blue-600 hover:underline">
            Sign in
          </a>
        </p>
      </div>

      <DataConsentModal
        isOpen={showConsentModal}
        onAccept={handleConsentAccept}
        onDecline={handleConsentDecline}
        onClose={() => setShowConsentModal(false)}
      />
    </>
  )
} 