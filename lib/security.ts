import { z } from 'zod'

// Rate limiting store (in production, use Redis or similar)
const rateLimitStore = new Map<string, { count: number; resetTime: number }>()

// Input validation schemas
export const emailSchema = z.string().email('Invalid email address')
export const passwordSchema = z.string().min(8, 'Password must be at least 8 characters')
export const universitySchema = z.string().min(1, 'University is required')
export const majorSchema = z.string().min(1, 'Major is required')

// Sanitize user input
export function sanitizeInput(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
}

// Rate limiting function
export function checkRateLimit(identifier: string, limit: number = 10, windowMs: number = 60000): boolean {
  const now = Date.now()
  const record = rateLimitStore.get(identifier)

  if (!record || now > record.resetTime) {
    rateLimitStore.set(identifier, { count: 1, resetTime: now + windowMs })
    return true
  }

  if (record.count >= limit) {
    return false
  }

  record.count++
  return true
}

// Validate and sanitize user data
export function validateUserData(data: any) {
  try {
    const validatedData = {
      email: emailSchema.parse(data.email),
      password: passwordSchema.parse(data.password),
      fullName: sanitizeInput(data.fullName || ''),
      major: majorSchema.parse(data.major || ''),
      university: universitySchema.parse(data.university || ''),
      graduationYear: z.number().min(new Date().getFullYear()).max(new Date().getFullYear() + 10).parse(data.graduationYear || new Date().getFullYear() + 4)
    }
    return { success: true, data: validatedData }
  } catch (error) {
    return { success: false, error: error instanceof z.ZodError ? error.errors[0].message : 'Validation failed' }
  }
}

// CSRF token generation and validation
export function generateCSRFToken(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

export function validateCSRFToken(token: string, storedToken: string): boolean {
  return token === storedToken
}

// SQL injection prevention
export function escapeSQL(input: string): string {
  return input.replace(/['";\\]/g, '')
}

// XSS prevention
export function escapeHTML(input: string): string {
  const div = document.createElement('div')
  div.textContent = input
  return div.innerHTML
}

// Secure password hashing (use bcrypt in production)
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hash = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

// Validate file upload
export function validateFileUpload(file: File, maxSize: number = 5 * 1024 * 1024, allowedTypes: string[] = ['image/jpeg', 'image/png', 'image/gif']): boolean {
  if (file.size > maxSize) return false
  if (!allowedTypes.includes(file.type)) return false
  return true
}

// Secure headers for API responses
export function getSecureHeaders(): Record<string, string> {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
  }
}

// Log security events
export function logSecurityEvent(event: string, details: any, userId?: string) {
  console.log(`[SECURITY] ${event}:`, {
    timestamp: new Date().toISOString(),
    userId,
    details,
    userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'server'
  })
} 