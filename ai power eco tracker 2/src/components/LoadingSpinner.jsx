import React from 'react'
import { Leaf } from 'lucide-react'

const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center h-64 space-y-4">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-eco-200"></div>
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-eco-600 border-t-transparent absolute top-0 left-0"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Leaf className="h-6 w-6 text-eco-600 animate-pulse" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-lg font-medium text-gray-700 animate-pulse">{message}</p>
        <div className="flex items-center justify-center space-x-1 mt-2">
          <div className="w-2 h-2 bg-eco-500 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-eco-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
          <div className="w-2 h-2 bg-eco-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        </div>
      </div>
    </div>
  )
}

export default LoadingSpinner