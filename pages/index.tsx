import Link from 'next/link'
import { GraduationCap, BookOpen, Users, Target } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-amber-50 to-blue-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b-2 border-amber-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Clarify</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login" className="text-gray-600 hover:text-blue-600 transition-colors">
                Sign In
              </Link>
              <Link 
                href="/signup" 
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-all duration-200 shadow-md"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Plan Your Academic Journey
            <span className="bg-gradient-to-r from-blue-600 to-yellow-400 bg-clip-text text-transparent"> with Confidence</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connect your academic goals with real course offerings. Get personalized recommendations, 
            track your progress, and make informed decisions about your education.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/signup" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-all duration-200 shadow-lg"
            >
              Start Planning
            </Link>
            <Link 
              href="/login" 
              className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-yellow-500 transition-all duration-200"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600">
              Powerful tools designed specifically for college students
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group hover:transform hover:scale-105 transition-all duration-200">
              <div className="bg-gradient-to-br from-blue-100 to-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-blue-200 group-hover:to-amber-200 transition-all duration-200">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Course Planning</h3>
              <p className="text-gray-600">
                Create personalized 4-year plans based on your major and graduation goals
              </p>
            </div>

            <div className="text-center group hover:transform hover:scale-105 transition-all duration-200">
              <div className="bg-gradient-to-br from-amber-100 to-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-amber-200 group-hover:to-blue-200 transition-all duration-200">
                <Target className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Goal Tracking</h3>
              <p className="text-gray-600">
                Set academic and career goals, then track your progress toward achieving them
              </p>
            </div>

            <div className="text-center group hover:transform hover:scale-105 transition-all duration-200">
              <div className="bg-gradient-to-br from-blue-100 to-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-blue-200 group-hover:to-amber-200 transition-all duration-200">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Student Community</h3>
              <p className="text-gray-600">
                Connect with peers, join study groups, and share experiences
              </p>
            </div>

            <div className="text-center group hover:transform hover:scale-105 transition-all duration-200">
              <div className="bg-gradient-to-br from-amber-100 to-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-amber-200 group-hover:to-blue-200 transition-all duration-200">
                <GraduationCap className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Smart Recommendations</h3>
              <p className="text-gray-600">
                Get AI-powered suggestions for courses, majors, and career paths
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Take Control of Your Education?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of students who are already planning their academic future
          </p>
          <Link 
            href="/signup" 
            className="bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-200 shadow-lg"
          >
            Get Started Today
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <GraduationCap className="h-8 w-8 text-amber-400" />
              <span className="ml-2 text-xl font-bold">Clarify</span>
            </div>
            <p className="text-gray-400">
              Empowering students to make informed academic decisions
            </p>
            <div className="mt-8 text-sm text-gray-400">
              © 2024 Clarify. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
} 