import React, { useState, useEffect } from 'react'
import { Quote, RefreshCw } from 'lucide-react'

const MotivationalQuotes = () => {
  const [currentQuote, setCurrentQuote] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const quotes = [
    {
      text: "The Earth does not belong to us; we belong to the Earth.",
      author: "Chief Seattle"
    },
    {
      text: "Small acts, when multiplied by millions of people, can transform the world.",
      author: "Howard Zinn"
    },
    {
      text: "The greatest threat to our planet is the belief that someone else will save it.",
      author: "Robert Swan"
    },
    {
      text: "We do not inherit the Earth from our ancestors; we borrow it from our children.",
      author: "Native American Proverb"
    },
    {
      text: "Every day is Earth Day, and I vote we start investing in a secure climate future right now.",
      author: "Jackie Speier"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentQuote((prev) => (prev + 1) % quotes.length)
        setIsAnimating(false)
      }, 300)
    }, 8000)

    return () => clearInterval(interval)
  }, [quotes.length])

  const nextQuote = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
      setIsAnimating(false)
    }, 300)
  }

  return (
    <div className="card bg-gradient-to-br from-eco-50 to-green-50 border-eco-200 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-eco-100 rounded-full -translate-y-16 translate-x-16 opacity-50"></div>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Quote className="h-5 w-5 text-eco-600" />
            <h3 className="font-semibold text-gray-900">Daily Inspiration</h3>
          </div>
          <button
            onClick={nextQuote}
            className="p-2 hover:bg-eco-100 rounded-lg transition-colors group"
          >
            <RefreshCw className="h-4 w-4 text-eco-600 group-hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>
        
        <div className={`transition-all duration-300 ${isAnimating ? 'opacity-0 transform translate-y-2' : 'opacity-100 transform translate-y-0'}`}>
          <blockquote className="text-lg text-gray-700 italic mb-3 leading-relaxed">
            "{quotes[currentQuote].text}"
          </blockquote>
          <cite className="text-eco-600 font-medium">
            — {quotes[currentQuote].author}
          </cite>
        </div>
        
        <div className="flex space-x-1 mt-4">
          {quotes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuote(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentQuote ? 'bg-eco-600 w-6' : 'bg-eco-300 hover:bg-eco-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default MotivationalQuotes