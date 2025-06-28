'use client'

import { useState, useEffect } from 'react'
import { Shield, CheckCircle, XCircle, Info } from 'lucide-react'

interface DataConsentModalProps {
  isOpen: boolean
  onAccept: () => void
  onDecline: () => void
  onClose: () => void
}

export default function DataConsentModal({ isOpen, onAccept, onDecline, onClose }: DataConsentModalProps) {
  const [hasConsented, setHasConsented] = useState<boolean | null>(null)

  useEffect(() => {
    // Check if user has already made a decision
    const consent = localStorage.getItem('dataConsent')
    if (consent) {
      setHasConsented(consent === 'true')
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('dataConsent', 'true')
    setHasConsented(true)
    onAccept()
  }

  const handleDecline = () => {
    localStorage.setItem('dataConsent', 'false')
    setHasConsented(false)
    onDecline()
  }

  if (!isOpen || hasConsented !== null) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center mb-4">
          <Shield className="h-8 w-8 text-blue-600 mr-3" />
          <h2 className="text-xl font-bold text-gray-900">Data Sharing Consent</h2>
        </div>

        <div className="mb-6">
          <p className="text-gray-700 mb-4">
            To provide you with the best academic planning experience, we'd like to:
          </p>

          <div className="space-y-3">
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-900">Share your course preferences</p>
                <p className="text-xs text-gray-600">Help improve course recommendations for all students</p>
              </div>
            </div>

            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-900">Analyze academic trends</p>
                <p className="text-xs text-gray-600">Identify popular majors and course combinations</p>
              </div>
            </div>

            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-900">Improve planning tools</p>
                <p className="text-xs text-gray-600">Make course planning more accurate and helpful</p>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <div className="flex items-start">
              <Info className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-blue-800 font-medium">Your privacy is protected</p>
                <p className="text-xs text-blue-700">
                  All data is anonymized and aggregated. We never share personal information.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={handleDecline}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Accept & Continue
          </button>
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <XCircle className="h-6 w-6" />
        </button>
      </div>
    </div>
  )
} 