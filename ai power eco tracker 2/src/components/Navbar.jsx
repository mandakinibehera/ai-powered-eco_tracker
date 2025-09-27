import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Leaf, User, LogOut, BarChart3, BookOpen, Plus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import ThemeToggle from './ThemeToggle'

const Navbar = () => {
  const { user, logout } = useAuth()
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg shadow-lg border-b border-eco-200 dark:border-gray-700 transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <Leaf className="h-8 w-8 text-eco-600 dark:text-eco-400 transition-all duration-300 group-hover:rotate-12 group-hover:scale-110" />
              <div className="absolute inset-0 bg-eco-400 dark:bg-eco-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 animate-pulse"></div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-eco-600 to-green-600 dark:from-eco-400 dark:to-green-400 bg-clip-text text-transparent">EcoTrack AI</span>
          </Link>

          {user ? (
            <div className="flex items-center space-x-6">
              <Link
                to="/dashboard"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${
                  isActive('/dashboard') 
                    ? 'bg-eco-100 dark:bg-eco-900/50 text-eco-700 dark:text-eco-300 shadow-md' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-eco-600 dark:hover:text-eco-400 hover:bg-eco-50 dark:hover:bg-gray-800'
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                <span>Dashboard</span>
              </Link>
              
              <Link
                to="/log-habits"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/log-habits') ? 'bg-eco-100 text-eco-700' : 'text-gray-600 hover:text-eco-600'
                }`}
              >
                <Plus className="h-4 w-4" />
                <span>Log Habits</span>
              </Link>
              
              <Link
                to="/progress"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/progress') ? 'bg-eco-100 text-eco-700' : 'text-gray-600 hover:text-eco-600'
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                <span>Progress</span>
              </Link>
              
              <Link
                to="/education"
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-colors ${
                  isActive('/education') ? 'bg-eco-100 text-eco-700' : 'text-gray-600 hover:text-eco-600'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>Learn</span>
              </Link>

              <div className="flex items-center space-x-4 ml-6 pl-6 border-l border-eco-200">
                <ThemeToggle />
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-eco-600" />
                  <span className="text-sm text-gray-700">{user.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center space-x-1 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link to="/education" className="text-gray-600 hover:text-eco-600 transition-colors">
                Learn
              </Link>
              <Link to="/login" className="btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar