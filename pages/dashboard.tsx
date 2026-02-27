import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { auth, db } from '../lib/firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { GraduationCap, BookOpen, Users, Target, LogOut, Settings, Plus, TrendingUp, Shield, CheckCircle, AlertCircle } from 'lucide-react'
import Link from 'next/link'

interface User {
  id: string
  email: string
  full_name: string
  major: string
  minors?: string[]
  intentions?: string[]
  graduation_year: number
  onboarding_complete: boolean
  data_sharing_consent: boolean
}

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    try {
      // Listen for auth state changes
      onAuthStateChanged(auth, async (authUser) => {
        if (!authUser) {
          // For demo purposes, create a mock user
          const mockUser = {
            id: 'demo-user-id',
            email: 'demo@example.com',
            full_name: 'Demo Student',
            major: 'Computer Science',
            minors: ['Mathematics', 'Economics'],
            intentions: ['Grad School', 'SWE Internship', 'Summer Research'],
            graduation_year: 2026,
            onboarding_complete: false,
            data_sharing_consent: true
          }
          setUser(mockUser)
          setLoading(false)
          return
        }

        // Get user profile from Firestore
        const userDocRef = doc(db, 'users', authUser.uid)
        const userDocSnap = await getDoc(userDocRef)

        if (userDocSnap.exists()) {
          const userData = userDocSnap.data()
          setUser({
            id: authUser.uid,
            email: authUser.email || '',
            full_name: userData.full_name || authUser.displayName || 'User',
            major: userData.major || '',
            minors: userData.minors || [],
            intentions: userData.intentions || [],
            graduation_year: userData.graduation_year || new Date().getFullYear() + 2,
            onboarding_complete: userData.onboarding_complete || false,
            data_sharing_consent: userData.data_sharing_consent || false
          })
        } else {
          // Use auth user data as fallback
          setUser({
            id: authUser.uid,
            email: authUser.email || '',
            full_name: authUser.displayName || 'User',
            major: '',
            minors: [],
            intentions: [],
            graduation_year: new Date().getFullYear() + 2,
            onboarding_complete: false,
            data_sharing_consent: false
          })
        }
        setLoading(false)
      })
    } catch (error) {
      console.error('Error checking user:', error)
      // For demo purposes, create a mock user
      const mockUser = {
        id: 'demo-user-id',
        email: 'demo@example.com',
        full_name: 'Demo Student',
        major: 'Computer Science',
        minors: ['Mathematics', 'Economics'],
        intentions: ['Grad School', 'SWE Internship', 'Summer Research'],
        graduation_year: 2026,
        onboarding_complete: false,
        data_sharing_consent: true
      }
      setUser(mockUser)
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    await signOut(auth)
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">College Planner</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {user.full_name}</span>
              <button
                onClick={handleSignOut}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-50 via-yellow-50 to-blue-100 rounded-lg shadow-md p-6 mb-8 border border-blue-100">
          <h1 className="text-3xl font-bold text-blue-900 mb-2">
            Welcome back, {user.full_name}!
          </h1>
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-900 border border-blue-200">
              🎓 Major: {user.major}
            </span>
            {user.minors && user.minors.length > 0 && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-900 border border-yellow-300">
                🏅 Minor{user.minors.length > 1 ? 's' : ''}: {user.minors.join(', ')}
              </span>
            )}
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-gray-100 text-gray-700 border border-gray-200">
              🎓 Class of {user.graduation_year}
            </span>
          </div>
          {user.intentions && user.intentions.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="text-blue-900 font-semibold mr-2">Intentions:</span>
              {user.intentions.map((intention, idx) => {
                const isSelected = intention === 'SWE Internship';
                return (
                  <span
                    key={idx}
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border shadow-sm transition-all
                      ${isSelected
                        ? 'bg-blue-600 text-white border-blue-800 ring-2 ring-blue-400'
                        : 'bg-blue-100 text-blue-900 border-blue-200 hover:bg-blue-200'}
                    `}
                  >
                    {intention}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {/* Data Sharing Status */}
        {user && (
          <div className="mb-8 bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Shield className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Data Sharing Status</h3>
                  <p className="text-sm text-gray-600">
                    {user.data_sharing_consent 
                      ? 'You\'re helping improve planning tools for all students'
                      : 'You\'ve opted out of data sharing for analytics'
                    }
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                {user.data_sharing_consent ? (
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                )}
                <span className={`text-sm font-medium ${
                  user.data_sharing_consent ? 'text-green-600' : 'text-yellow-600'
                }`}>
                  {user.data_sharing_consent ? 'Sharing Enabled' : 'Sharing Disabled'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Link href="/planner" className="block">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center mb-4">
                <BookOpen className="h-8 w-8 text-blue-600" />
                <h3 className="ml-3 text-lg font-semibold text-gray-900">Course Planning</h3>
              </div>
              <p className="text-gray-600">Create and manage your academic plan</p>
            </div>
          </Link>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center mb-4">
              <Target className="h-8 w-8 text-green-600" />
              <h3 className="ml-3 text-lg font-semibold text-gray-900">Goals</h3>
            </div>
            <p className="text-gray-600">Track your academic and career goals</p>
          </div>

          <Link href="/privacy" className="block">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-center mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
                <h3 className="ml-3 text-lg font-semibold text-gray-900">Privacy Settings</h3>
              </div>
              <p className="text-gray-600">Manage your data sharing preferences</p>
            </div>
          </Link>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center mb-4">
              <GraduationCap className="h-8 w-8 text-orange-600" />
              <h3 className="ml-3 text-lg font-semibold text-gray-900">Resources</h3>
            </div>
            <p className="text-gray-600">Study guides and helpful content</p>
          </div>
        </div>

        {/* Onboarding Prompt */}
        {!user.onboarding_complete && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-blue-900 mb-2">
              Complete Your Profile
            </h2>
            <p className="text-blue-700 mb-4">
              Help us personalize your experience by completing your academic profile.
            </p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              Complete Profile
            </button>
          </div>
        )}
      </div>
    </div>
  )
} 