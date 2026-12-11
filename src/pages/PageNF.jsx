import React from 'react'
import { Link } from 'react-router-dom'

function PageNF() {
  return (
    <div>
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-green-50 px-4 text-center">
      <h1 className="text-8xl font-bold text-green-700">404</h1>

      <h2 className="mt-4 text-2xl font-semibold text-gray-800">
        Page Not Found
      </h2>

      <p className="mt-2 text-gray-600">
        Sorry, the page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
      >
        Back to Home
      </Link>
    </div>
    </div>
  )
}

export default PageNF
