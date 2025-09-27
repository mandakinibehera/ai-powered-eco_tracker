import React, { useState, useEffect } from 'react'
import { Lightbulb, Leaf, Recycle, Zap, BookOpen, ExternalLink } from 'lucide-react'
import axios from 'axios'

const Education = () => {
  const [tips, setTips] = useState([])
  const [articles, setArticles] = useState([])
  const [dailyFact, setDailyFact] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEducationalContent()
  }, [])

  const fetchEducationalContent = async () => {
    try {
      const [tipsRes, articlesRes, factRes] = await Promise.all([
        axios.get('/api/education/tips'),
        axios.get('/api/education/articles'),
        axios.get('/api/education/daily-fact')
      ])
      
      setTips(tipsRes.data)
      setArticles(articlesRes.data)
      setDailyFact(factRes.data.fact)
    } catch (error) {
      console.error('Error fetching educational content:', error)
      // Fallback content
      setTips(fallbackTips)
      setArticles(fallbackArticles)
      setDailyFact("Did you know? A single tree can absorb 48 pounds of CO₂ per year!")
    } finally {
      setLoading(false)
    }
  }

  const fallbackTips = [
    {
      id: 1,
      title: "Switch to LED Bulbs",
      description: "LED bulbs use 75% less energy and last 25 times longer than incandescent bulbs.",
      category: "energy",
      impact: "High",
      icon: "Zap"
    },
    {
      id: 2,
      title: "Use Public Transportation",
      description: "Taking public transport can reduce your carbon footprint by up to 45% compared to driving alone.",
      category: "transport",
      impact: "High",
      icon: "Leaf"
    },
    {
      id: 3,
      title: "Reduce Meat Consumption",
      description: "Eating one less meat meal per week can save 1,900 pounds of CO₂ equivalent per year.",
      category: "food",
      impact: "Medium",
      icon: "Leaf"
    },
    {
      id: 4,
      title: "Recycle Properly",
      description: "Proper recycling can reduce waste by 30% and save energy equivalent to powering 18 million homes.",
      category: "waste",
      impact: "Medium",
      icon: "Recycle"
    }
  ]

  const fallbackArticles = [
    {
      id: 1,
      title: "10 Simple Ways to Reduce Your Carbon Footprint",
      summary: "Practical tips for everyday sustainable living that anyone can implement.",
      readTime: "5 min read",
      category: "lifestyle"
    },
    {
      id: 2,
      title: "The Science Behind Climate Change",
      summary: "Understanding the greenhouse effect and how human activities contribute to global warming.",
      readTime: "8 min read",
      category: "science"
    },
    {
      id: 3,
      title: "Sustainable Fashion: A Beginner's Guide",
      summary: "How to build an eco-friendly wardrobe without breaking the bank.",
      readTime: "6 min read",
      category: "fashion"
    }
  ]

  const getIcon = (iconName) => {
    const icons = {
      Zap: Zap,
      Leaf: Leaf,
      Recycle: Recycle,
      Lightbulb: Lightbulb
    }
    return icons[iconName] || Lightbulb
  }

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'High': return 'text-green-600 bg-green-100'
      case 'Medium': return 'text-yellow-600 bg-yellow-100'
      case 'Low': return 'text-blue-600 bg-blue-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-eco-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Learn & Grow</h1>
        <p className="text-gray-600">Discover tips, facts, and insights for sustainable living</p>
      </div>

      {/* Daily Eco Fact */}
      <div className="card bg-gradient-to-r from-eco-50 to-blue-50 border-eco-300">
        <div className="flex items-start space-x-3">
          <Lightbulb className="h-6 w-6 text-eco-600 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">💡 Daily Eco Fact</h3>
            <p className="text-gray-700">{dailyFact}</p>
          </div>
        </div>
      </div>

      {/* Eco Tips */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Sustainability Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tips.map((tip) => {
            const IconComponent = getIcon(tip.icon)
            return (
              <div key={tip.id} className="card hover:shadow-xl transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <IconComponent className="h-8 w-8 text-eco-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{tip.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(tip.impact)}`}>
                        {tip.impact} Impact
                      </span>
                    </div>
                    <p className="text-gray-600">{tip.description}</p>
                    <div className="mt-3">
                      <span className="inline-block px-3 py-1 bg-eco-100 text-eco-700 text-sm rounded-full capitalize">
                        {tip.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Educational Articles */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Educational Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <div key={article.id} className="card hover:shadow-xl transition-shadow group cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <BookOpen className="h-6 w-6 text-eco-600" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-eco-600 transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-eco-600 transition-colors">
                {article.title}
              </h3>
              <p className="text-gray-600 mb-4">{article.summary}</p>
              <div className="flex items-center justify-between">
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full capitalize">
                  {article.category}
                </span>
                <span className="text-sm text-gray-500">{article.readTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card bg-eco-50 border-eco-200">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Take Action Today</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4">
            <Leaf className="h-8 w-8 text-eco-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 mb-1">Plant a Tree</h4>
            <p className="text-sm text-gray-600">Offset your carbon footprint</p>
          </div>
          <div className="text-center p-4">
            <Recycle className="h-8 w-8 text-eco-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 mb-1">Start Recycling</h4>
            <p className="text-sm text-gray-600">Reduce waste effectively</p>
          </div>
          <div className="text-center p-4">
            <Zap className="h-8 w-8 text-eco-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900 mb-1">Save Energy</h4>
            <p className="text-sm text-gray-600">Switch to renewables</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Education