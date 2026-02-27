import { NextPageContext } from 'next'
import { useEffect } from 'react'
import { useRouter } from 'next/router'

interface ErrorProps {
  statusCode?: number
  hasGetInitialPropsRun?: boolean
  err?: Error
}

function Error({ statusCode, hasGetInitialPropsRun, err }: ErrorProps) {
  const router = useRouter()

  useEffect(() => {
    if (!hasGetInitialPropsRun && err) {
      // Log error to console for debugging
      console.error('Error details:', err)
    }
  }, [hasGetInitialPropsRun, err])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          {statusCode || 'Error'}
        </h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          {statusCode === 404
            ? 'Page Not Found'
            : statusCode === 500
            ? 'Internal Server Error'
            : 'Something went wrong'}
        </h2>
        <p className="text-gray-600 mb-8">
          {statusCode === 404
            ? "The page you're looking for doesn't exist."
            : 'An unexpected error occurred. Please try again later.'}
        </p>
        <div className="space-y-3">
          <button
            onClick={() => router.push('/')}
            className="w-full bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
          >
            Go to Homepage
          </button>
          <button
            onClick={() => router.back()}
            className="w-full bg-gray-200 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-300 transition-colors"
          >
            Go Back
          </button>
        </div>
        {process.env.NODE_ENV === 'development' && err && (
          <div className="mt-8 p-4 bg-red-50 border border-red-200 rounded-md text-left">
            <p className="text-sm font-semibold text-red-800 mb-2">Error Details (Development Only):</p>
            <pre className="text-xs text-red-700 overflow-auto">
              {err.message}
              {err.stack && `\n\n${err.stack}`}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

Error.getInitialProps = ({ res, err, asPath }: NextPageContext) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404
  return {
    statusCode,
    hasGetInitialPropsRun: true,
    err: err || undefined,
  }
}

export default Error

