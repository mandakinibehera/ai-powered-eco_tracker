import React from 'react'

const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const CardSkeleton = () => (
    <div className="card animate-pulse">
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
        <div className="flex-1">
          <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-gray-300 rounded"></div>
        <div className="h-3 bg-gray-300 rounded w-5/6"></div>
        <div className="h-3 bg-gray-300 rounded w-4/6"></div>
      </div>
    </div>
  )

  const StatSkeleton = () => (
    <div className="card text-center animate-pulse">
      <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4"></div>
      <div className="h-8 bg-gray-300 rounded w-20 mx-auto mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-24 mx-auto"></div>
    </div>
  )

  const ListSkeleton = () => (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="flex items-center space-x-3 p-3 bg-gray-100 rounded-lg animate-pulse">
          <div className="w-8 h-8 bg-gray-300 rounded"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-300 rounded w-3/4 mb-1"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
          </div>
          <div className="w-16 h-6 bg-gray-300 rounded"></div>
        </div>
      ))}
    </div>
  )

  const skeletons = {
    card: CardSkeleton,
    stat: StatSkeleton,
    list: ListSkeleton
  }

  const SkeletonComponent = skeletons[type] || CardSkeleton

  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonComponent key={i} />
      ))}
    </div>
  )
}

export default SkeletonLoader