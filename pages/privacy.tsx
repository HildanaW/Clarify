import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { auth, db } from '@/lib/firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import PrivacyPolicy from '@/components/security/PrivacyPolicy'
import { Shield, ToggleLeft, ToggleRight, AlertCircle, CheckCircle } from 'lucide-react'

export default function PrivacyPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [dataSharingConsent, setDataSharingConsent] = useState(false)
  const [updating, setUpdating] = useState(false)
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    onAuthStateChanged(auth, async (authUser) => {
      if (!authUser) {
        router.push('/login')
        return
      }

      setUser(authUser)
      
      // Get user's privacy settings from Firestore
      const userDocRef = doc(db, 'users', authUser.uid)
      const userDocSnap = await getDoc(userDocRef)

      if (userDocSnap.exists()) {
        const userData = userDocSnap.data()
        setDataSharingConsent(userData.data_sharing_consent || false)
      }
      
      setLoading(false)
    })
  }

  const updateDataSharingConsent = async (consent: boolean) => {
    if (!user) return
    
    setUpdating(true)
    try {
      const userDocRef = doc(db, 'users', user.uid)
      await updateDoc(userDocRef, {
        data_sharing_consent: consent
      })

      setDataSharingConsent(consent)
    } catch (error) {
      console.error('Error updating consent:', error)
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading privacy settings...</p>
        </div>
      </div>
    )
  }

  if (showPrivacyPolicy) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <button
              onClick={() => setShowPrivacyPolicy(false)}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              ← Back to Privacy Settings
            </button>
          </div>
        </div>
        <PrivacyPolicy />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex items-center">
            <Shield className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">Privacy Settings</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Settings */}
          <div className="md:col-span-2 space-y-6">
            {/* Data Sharing Consent */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Data Sharing for Optimal Planning</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Help improve course recommendations and planning tools
                  </p>
                </div>
                <button
                  onClick={() => updateDataSharingConsent(!dataSharingConsent)}
                  disabled={updating}
                  className="flex items-center"
                >
                  {dataSharingConsent ? (
                    <ToggleRight className="h-8 w-8 text-green-600" />
                  ) : (
                    <ToggleLeft className="h-8 w-8 text-gray-400" />
                  )}
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-start">
                  {dataSharingConsent ? (
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 mt-0.5" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {dataSharingConsent ? 'Sharing enabled' : 'Sharing disabled'}
                    </p>
                    <p className="text-xs text-gray-600">
                      {dataSharingConsent 
                        ? 'Your anonymized data helps improve planning tools for all students'
                        : 'You can still use all features, but won\'t contribute to improving recommendations'
                      }
                    </p>
                  </div>
                </div>
              </div>

              {updating && (
                <div className="mt-4 text-sm text-gray-600">
                  Updating preferences...
                </div>
              )}
            </div>

            {/* What We Collect */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">What We Collect</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium text-gray-900">Account Information</h4>
                  <p className="text-sm text-gray-600">Email, name, university, major, graduation year</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-medium text-gray-900">Academic Preferences</h4>
                  <p className="text-sm text-gray-600">Course selections, academic goals, study patterns</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-medium text-gray-900">Usage Analytics</h4>
                  <p className="text-sm text-gray-600">How you interact with planning tools and features</p>
                </div>
              </div>
            </div>

            {/* How We Use Data */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">How We Use Your Data</h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Personalized Planning</p>
                    <p className="text-xs text-gray-600">Create customized academic plans for you</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Course Recommendations</p>
                    <p className="text-xs text-gray-600">Suggest relevant courses and pathways</p>
                  </div>
                </div>
                {dataSharingConsent && (
                  <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Service Improvement</p>
                    <p className="text-xs text-gray-600">Help improve tools for all students (anonymized)</p>
                  </div>
                </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowPrivacyPolicy(true)}
                  className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">View Privacy Policy</div>
                  <div className="text-sm text-gray-600">Read our complete privacy policy</div>
                </button>
                
                <button
                  onClick={() => router.push('/dashboard')}
                  className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="font-medium text-gray-900">Back to Dashboard</div>
                  <div className="text-sm text-gray-600">Return to your main dashboard</div>
                </button>
              </div>
            </div>

            {/* Data Rights */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Your Rights</h3>
              <ul className="text-sm text-blue-800 space-y-2">
                <li>• Access your personal data</li>
                <li>• Request data deletion</li>
                <li>• Update preferences anytime</li>
                <li>• Opt out of data sharing</li>
              </ul>
            </div>

            {/* Contact */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Questions?</h3>
              <p className="text-sm text-gray-600 mb-3">
                Contact our privacy team for any concerns about your data.
              </p>
              <a
                href="mailto:privacy@clarify.edu"
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                privacy@clarify.edu
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 