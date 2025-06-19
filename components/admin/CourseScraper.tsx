'use client'

import { useState } from 'react'
import { Download, Loader2, AlertCircle, CheckCircle } from 'lucide-react'

interface ScrapedCourse {
  code: string
  name: string
  description: string
  credits: number | null
  prerequisites: string
}

interface ScrapingResult {
  success: boolean
  university: string
  courseCount: number
  courses: ScrapedCourse[]
  error?: string
}

export default function CourseScraper() {
  const [university, setUniversity] = useState('')
  const [courseCatalogUrl, setCourseCatalogUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ScrapingResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const predefinedUniversities = [
    'Harvard University',
    'Stanford University',
    'MIT',
    'Custom University'
  ]

  const handleScrape = async () => {
    if (!university) {
      setError('Please select a university')
      return
    }

    if (university === 'Custom University' && !courseCatalogUrl) {
      setError('Please provide a course catalog URL for custom universities')
      return
    }

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('/api/scrape-courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          university,
          courseCatalogUrl: university === 'Custom University' ? courseCatalogUrl : undefined
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to scrape courses')
      }

      setResult(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const downloadCourses = () => {
    if (!result?.courses) return

    const dataStr = JSON.stringify(result.courses, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${university.toLowerCase().replace(/\s+/g, '_')}_courses.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Course Scraper</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Scrape Course Catalog</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              University
            </label>
            <select
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a university</option>
              {predefinedUniversities.map((uni) => (
                <option key={uni} value={uni}>
                  {uni}
                </option>
              ))}
            </select>
          </div>

          {university === 'Custom University' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Catalog URL
              </label>
              <input
                type="url"
                value={courseCatalogUrl}
                onChange={(e) => setCourseCatalogUrl(e.target.value)}
                placeholder="https://example.edu/courses"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-sm text-gray-500 mt-1">
                Provide the URL to the university's course catalog page
              </p>
            </div>
          )}

          {error && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded flex items-center">
              <AlertCircle className="h-4 w-4 mr-2" />
              {error}
            </div>
          )}

          <button
            onClick={handleScrape}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Scraping Courses...
              </>
            ) : (
              'Start Scraping'
            )}
          </button>
        </div>
      </div>

      {result && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
              <h2 className="text-xl font-semibold">Scraping Results</h2>
            </div>
            <button
              onClick={downloadCourses}
              className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 flex items-center"
            >
              <Download className="h-4 w-4 mr-2" />
              Download JSON
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{result.courseCount}</div>
              <div className="text-sm text-blue-700">Courses Found</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{result.university}</div>
              <div className="text-sm text-green-700">University</div>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {result.courses.filter(c => c.credits).length}
              </div>
              <div className="text-sm text-purple-700">With Credits</div>
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left">Code</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Credits</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
                </tr>
              </thead>
              <tbody>
                {result.courses.slice(0, 20).map((course, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 font-mono text-sm">
                      {course.code}
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      {course.name}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-center">
                      {course.credits || 'N/A'}
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-sm">
                      {course.description?.substring(0, 100)}
                      {course.description?.length > 100 ? '...' : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {result.courses.length > 20 && (
              <p className="text-sm text-gray-500 mt-2">
                Showing first 20 courses. Download the JSON file to see all {result.courseCount} courses.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  )
} 