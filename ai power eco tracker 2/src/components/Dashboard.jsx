import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Leaf, TrendingDown, Award, Target, Plus, Lightbulb, Zap, Calendar } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from './LoadingSpinner'
import ProgressRing from './ProgressRing'
import AnimatedCounter from './AnimatedCounter'
import MotivationalQuotes from './MotivationalQuotes'
import GlowingButton from './GlowingButton'
import axios from 'axios'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    todayFootprint: 0,
    weeklyAverage: 0,
    totalPoints: 0,
    streak: 0
  })
  const [recentHabits, setRecentHabits] = useState([])
  const [aiSuggestion, setAiSuggestion] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [statsRes, habitsRes, suggestionRes] = await Promise.all([
        axios.get('/api/dashboard/stats'),
        axios.get('/api/habits/recent'),
        axios.get('/api/ai/suggestion')
      ])
      
      console.log('Dashboard stats:', statsRes.data)
      console.log('Recent habits:', habitsRes.data)
      
      setStats(statsRes.data)
      setRecentHabits(habitsRes.data)
      setAiSuggestion(suggestionRes.data.suggestion)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      // Set default values if API fails
      setStats({
        todayFootprint: 0,
        weeklyAverage: 0,
        totalPoints: 0,
        streak: 0
      })
      setRecentHabits([])
      setAiSuggestion('Start logging your habits to get personalized suggestions!')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner message="Loading your eco dashboard..." />
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <ProgressRing progress={Math.min((stats.totalPoints / 100) * 100, 100)} size={80} />
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-eco-600 to-green-600 bg-clip-text text-transparent mb-3">
          Welcome back, {user.name}! 🌱
        </h1>
        <p className="text-xl text-gray-600">Let's make today more sustainable</p>
        <div className="mt-4 flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2 text-eco-600">
            <Zap className="h-4 w-4" />
            <span>Level {Math.floor(stats.totalPoints / 50) + 1}</span>
          </div>
          <div className="flex items-center space-x-2 text-blue-600">
            <Target className="h-4 w-4" />
            <span>{stats.totalPoints} points</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card text-center hover:-translate-y-2 transition-all duration-300 bg-gradient-to-br from-white to-red-50 dark:from-gray-800 dark:to-red-900/20 border-red-200 dark:border-red-800 group neon-glow">
          <div className="flex justify-center mb-3">
            <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full group-hover:bg-red-200 dark:group-hover:bg-red-800/40 transition-colors">
              <TrendingDown className="h-8 w-8 text-red-600 dark:text-red-400" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">
            <AnimatedCounter end={stats.todayFootprint} suffix=" kg" />
          </h3>
          <p className="text-gray-600 dark:text-gray-300 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">kg CO₂ Today</p>
          <div className="mt-2 text-xs text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
            {stats.todayFootprint > 10 ? '⚠️ High impact' : stats.todayFootprint > 5 ? '⚡ Moderate' : '✅ Low impact'}
          </div>
        </div>

        <div className="card text-center hover:-translate-y-2 transition-all duration-300 bg-gradient-to-br from-white to-blue-50 border-blue-200 group">
          <div className="flex justify-center mb-3">
            <div className="p-3 bg-blue-100 rounded-full group-hover:bg-blue-200 transition-colors">
              <Target className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
            <AnimatedCounter end={stats.weeklyAverage} suffix=" kg" />
          </h3>
          <p className="text-gray-600 group-hover:text-blue-600 transition-colors">Weekly Average</p>
          <div className="mt-2 text-xs text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
            📊 Trending {stats.weeklyAverage > stats.todayFootprint ? 'down' : 'up'}
          </div>
        </div>

        <div className="card text-center hover:-translate-y-2 transition-all duration-300 bg-gradient-to-br from-white to-yellow-50 border-yellow-200 group">
          <div className="flex justify-center mb-3">
            <div className="p-3 bg-yellow-100 rounded-full group-hover:bg-yellow-200 transition-colors">
              <Award className="h-8 w-8 text-yellow-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 group-hover:text-yellow-700 transition-colors">
            <AnimatedCounter end={stats.totalPoints} />
          </h3>
          <p className="text-gray-600 group-hover:text-yellow-600 transition-colors">Eco Points</p>
          <div className="mt-2 text-xs text-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity">
            🏆 {stats.totalPoints > 100 ? 'Eco Champion!' : 'Keep going!'}
          </div>
        </div>

        <div className="card text-center hover:-translate-y-2 transition-all duration-300 bg-gradient-to-br from-white to-green-50 border-green-200 group">
          <div className="flex justify-center mb-3">
            <div className="p-3 bg-green-100 rounded-full group-hover:bg-green-200 transition-colors">
              <Leaf className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 group-hover:text-green-700 transition-colors">
            <AnimatedCounter end={stats.streak} />
          </h3>
          <p className="text-gray-600 group-hover:text-green-600 transition-colors">Day Streak</p>
          <div className="mt-2 text-xs text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
            {stats.streak > 0 ? `🔥 ${stats.streak} days strong!` : '🌱 Start your streak'}
          </div>
        </div>
      </div>

      {/* AI Suggestion */}
      {aiSuggestion && (
        <div className="card bg-gradient-to-r from-eco-50 via-blue-50 to-purple-50 border-2 border-eco-300 hover:border-eco-400 transition-all duration-300 animate-fade-in">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-gradient-to-br from-eco-100 to-blue-100 rounded-full animate-pulse">
              <Lightbulb className="h-6 w-6 text-eco-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-3">
                <h3 className="font-bold text-lg text-gray-900">AI Eco Tip</h3>
                <div className="px-2 py-1 bg-eco-200 text-eco-800 text-xs rounded-full font-medium animate-bounce">
                  🤖 Personalized
                </div>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{aiSuggestion}</p>
              <div className="mt-4 flex items-center space-x-2 text-sm text-eco-600">
                <div className="w-2 h-2 bg-eco-500 rounded-full animate-pulse"></div>
                <span>Powered by your habit patterns</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              to="/log-habits"
              className="flex items-center space-x-3 p-3 rounded-lg border border-eco-200 hover:bg-eco-50 transition-colors"
            >
              <Plus className="h-5 w-5 text-eco-600" />
              <span className="text-gray-700">Log Today's Habits</span>
            </Link>
            <Link
              to="/progress"
              className="flex items-center space-x-3 p-3 rounded-lg border border-eco-200 hover:bg-eco-50 transition-colors"
            >
              <TrendingDown className="h-5 w-5 text-eco-600" />
              <span className="text-gray-700">View Progress</span>
            </Link>
            <Link
              to="/education"
              className="flex items-center space-x-3 p-3 rounded-lg border border-eco-200 hover:bg-eco-50 transition-colors"
            >
              <Lightbulb className="h-5 w-5 text-eco-600" />
              <span className="text-gray-700">Learn Eco Tips</span>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900">Recent Activity</h3>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-eco-600" />
              <span className="text-sm text-gray-500">Last 5 entries</span>
            </div>
          </div>
          {recentHabits.length > 0 ? (
            <div className="space-y-3">
              {recentHabits.map((habit, index) => (
                <div key={index} className="group flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-eco-50 rounded-xl hover:shadow-md transition-all duration-200 border border-gray-200 hover:border-eco-300">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${
                      habit.category === 'transport' ? 'bg-blue-100 text-blue-600' :
                      habit.category === 'food' ? 'bg-green-100 text-green-600' :
                      habit.category === 'energy' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-purple-100 text-purple-600'
                    }`}>
                      {habit.category === 'transport' && '🚗'}
                      {habit.category === 'food' && '🍽️'}
                      {habit.category === 'energy' && '⚡'}
                      {habit.category === 'shopping' && '🛍️'}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 capitalize group-hover:text-eco-700 transition-colors">{habit.category}</p>
                      <p className="text-sm text-gray-600">{habit.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-eco-600 group-hover:text-eco-700 transition-colors">
                      {habit.footprint.toFixed(1)}
                    </span>
                    <p className="text-xs text-gray-500">kg CO₂</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="mb-4">
                <Leaf className="h-16 w-16 text-gray-300 mx-auto" />
              </div>
              <p className="text-gray-500 mb-6 text-lg">No habits logged yet</p>
              <Link to="/log-habits">
                <GlowingButton className="inline-flex items-center space-x-2">
                  <Plus className="h-4 w-4" />
                  <span>Log Your First Habit</span>
                </GlowingButton>
              </Link>
            </div>
          )}
        </div>
      </div>
      {/* Motivational Quote */}
      <MotivationalQuotes />
    </div>
  )
}

export default Dashboard