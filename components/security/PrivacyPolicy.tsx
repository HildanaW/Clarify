'use client'

import { useState } from 'react'
import { Shield, Lock, Eye, Database, Users, BarChart3 } from 'lucide-react'

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState('overview')

  const sections = [
    {
      id: 'overview',
      title: 'Overview',
      icon: Shield,
      content: (
        <div className="space-y-4">
          <p className="text-gray-700">
            At Clarify, we are committed to protecting your privacy and ensuring the security of your personal information. 
            This privacy policy explains how we collect, use, and safeguard your data.
          </p>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">Key Principles</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• We only collect data necessary for providing our services</li>
              <li>• Your personal information is never sold to third parties</li>
              <li>• You have full control over your data sharing preferences</li>
              <li>• All data is encrypted and stored securely</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'data-collection',
      title: 'Data Collection',
      icon: Database,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Information We Collect</h4>
          <div className="space-y-3">
            <div className="border-l-4 border-blue-500 pl-4">
              <h5 className="font-medium text-gray-900">Account Information</h5>
              <p className="text-sm text-gray-600">Email address, full name, university, major, graduation year</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h5 className="font-medium text-gray-900">Academic Data (Optional)</h5>
              <p className="text-sm text-gray-600">Course preferences, academic goals, study patterns</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h5 className="font-medium text-gray-900">Usage Analytics</h5>
              <p className="text-sm text-gray-600">How you interact with our planning tools and features</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'data-usage',
      title: 'How We Use Data',
      icon: BarChart3,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Primary Uses</h4>
          <div className="grid gap-3">
            <div className="p-3 bg-gray-50 rounded-lg">
              <h5 className="font-medium text-gray-900">Personalized Planning</h5>
              <p className="text-sm text-gray-600">Create customized academic plans based on your major and goals</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <h5 className="font-medium text-gray-900">Course Recommendations</h5>
              <p className="text-sm text-gray-600">Suggest relevant courses and academic pathways</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <h5 className="font-medium text-gray-900">Service Improvement</h5>
              <p className="text-sm text-gray-600">Enhance our tools based on aggregated usage patterns</p>
            </div>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-semibold text-yellow-900 mb-2">Data Sharing Consent</h4>
            <p className="text-sm text-yellow-800">
              When you consent to data sharing, we may use anonymized, aggregated data to:
            </p>
            <ul className="text-sm text-yellow-800 mt-2 space-y-1">
              <li>• Identify popular majors and course combinations</li>
              <li>• Improve course planning algorithms</li>
              <li>• Provide insights to universities about student preferences</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'data-protection',
      title: 'Data Protection',
      icon: Lock,
      content: (
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900">Security Measures</h4>
          <div className="space-y-3">
            <div className="flex items-start">
              <Lock className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
              <div>
                <h5 className="font-medium text-gray-900">Encryption</h5>
                <p className="text-sm text-gray-600">All data is encrypted in transit and at rest using industry-standard protocols</p>
              </div>
            </div>
            <div className="flex items-start">
              <Shield className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
              <div>
                <h5 className="font-medium text-gray-900">Access Controls</h5>
                <p className="text-sm text-gray-600">Strict access controls ensure only authorized personnel can access your data</p>
              </div>
            </div>
            <div className="flex items-start">
              <Eye className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
              <div>
                <h5 className="font-medium text-gray-900">Anonymization</h5>
                <p className="text-sm text-gray-600">Personal identifiers are removed when data is used for analytics</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-900 mb-2">Your Rights</h4>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• Access and download your personal data</li>
              <li>• Request deletion of your account and data</li>
              <li>• Update your data sharing preferences at any time</li>
              <li>• Opt out of data sharing while still using core features</li>
            </ul>
          </div>
        </div>
      )
    }
  ]

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-gray-600">How we protect and use your data</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Navigation */}
        <div className="md:col-span-1">
          <nav className="space-y-2">
            {sections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center p-3 rounded-lg text-left transition-colors ${
                    activeSection === section.id
                      ? 'bg-blue-100 text-blue-900 border-l-4 border-blue-500'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {section.title}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="md:col-span-3">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            {sections.find(s => s.id === activeSection)?.content}
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-sm text-gray-500">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        <p className="mt-2">
          Questions about our privacy policy? Contact us at{' '}
          <a href="mailto:privacy@clarify.edu" className="text-blue-600 hover:underline">
            privacy@clarify.edu
          </a>
        </p>
      </div>
    </div>
  )
} 