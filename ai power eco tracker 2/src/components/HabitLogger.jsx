import React, { useState, useEffect } from 'react'
import { Car, Bus, Bike, Utensils, Zap, ShoppingBag, Plus, CheckCircle, Minus, TrendingUp, Leaf } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import GlowingButton from './GlowingButton'
import ImpactVisualizer from './ImpactVisualizer'
import axios from 'axios'

const HabitLogger = () => {
  const location = useLocation()
  const [selectedCategory, setSelectedCategory] = useState('')
  const [habitData, setHabitData] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [animateFootprint, setAnimateFootprint] = useState(false)

  const categories = {
    transport: {
      icon: Car,
      title: 'Transportation',
      options: [
        { id: 'car', label: 'Car (km)', icon: Car, factor: 0.21 },
        { id: 'bus', label: 'Bus (km)', icon: Bus, factor: 0.089 },
        { id: 'bike', label: 'Bike (km)', icon: Bike, factor: 0 }
      ]
    },
    food: {
      icon: Utensils,
      title: 'Food',
      options: [
        { id: 'meat', label: 'Meat meals', icon: Utensils, factor: 3.3 },
        { id: 'vegetarian', label: 'Vegetarian meals', icon: Utensils, factor: 1.7 },
        { id: 'vegan', label: 'Vegan meals', icon: Utensils, factor: 1.0 }
      ]
    },
    energy: {
      icon: Zap,
      title: 'Energy',
      options: [
        { id: 'electricity', label: 'Electricity (kWh)', icon: Zap, factor: 0.5 }
      ]
    },
    shopping: {
      icon: ShoppingBag,
      title: 'Shopping',
      options: [
        { id: 'clothes', label: 'New clothes', icon: ShoppingBag, factor: 10 },
        { id: 'electronics', label: 'Electronics', icon: ShoppingBag, factor: 50 }
      ]
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await axios.post('/api/habits/log', {
        category: selectedCategory,
        data: habitData
      })
      console.log('Habit logged successfully:', response.data)
      setSuccess(true)
      setTimeout(() => {
        setSuccess(false)
        setSelectedCategory('')
        setHabitData({})
      }, 3000)
    } catch (error) {
      console.error('Error logging habit:', error.response?.data || error.message)
      alert('Failed to log habit: ' + (error.response?.data?.message || error.message))
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (optionId, value) => {
    const newData = { ...habitData, [optionId]: parseFloat(value) || 0 }
    setHabitData(newData)
    setAnimateFootprint(true)
    setTimeout(() => setAnimateFootprint(false), 300)
  }

  useEffect(() => {
    if (location.state?.selectedCategory && categories[location.state.selectedCategory]) {
      setSelectedCategory(location.state.selectedCategory)
    }
  }, [location])

  const incrementValue = (optionId) => {
    const currentValue = habitData[optionId] || 0
    handleInputChange(optionId, currentValue + 1)
  }

  const decrementValue = (optionId) => {
    const currentValue = habitData[optionId] || 0
    if (currentValue > 0) {
      handleInputChange(optionId, currentValue - 1)
    }
  }

  const calculateFootprint = () => {
    if (!selectedCategory) return 0
    
    const category = categories[selectedCategory]
    return category.options.reduce((total, option) => {
      const value = habitData[option.id] || 0
      return total + (value * option.factor)
    }, 0)
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="card bg-gradient-to-br from-green-50 to-eco-100 border-2 border-green-300 animate-pulse">
          <div className="relative">
            <div className="absolute inset-0 bg-green-200 rounded-full opacity-20 animate-ping"></div>
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6 animate-bounce relative z-10" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4 animate-fade-in">Habit Logged Successfully!</h2>
          <div className="bg-white rounded-lg p-4 mb-4 shadow-inner">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <TrendingUp className="h-5 w-5 text-eco-600" />
              <span className="text-lg font-semibold text-gray-700">Carbon footprint:</span>
            </div>
            <div className="text-2xl font-bold text-eco-600">
              {calculateFootprint().toFixed(2)} kg CO₂
            </div>
          </div>
          <div className="flex items-center justify-center space-x-2 text-green-600">
            <div className="animate-spin">🌱</div>
            <p className="text-lg font-medium">You earned 10 eco points!</p>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            Keep up the great work tracking your environmental impact!
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-4">
          <div className="p-4 bg-gradient-to-br from-eco-100 to-green-100 rounded-full shadow-lg">
            <Leaf className="h-12 w-12 text-eco-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-eco-600 to-green-600 bg-clip-text text-transparent">
          Log Your Daily Habits
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Track your activities and see their real environmental impact with live carbon footprint calculations
        </p>
        <div className="mt-4 flex items-center justify-center space-x-6 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-eco-500 rounded-full animate-pulse"></div>
            <span>Real-time calculations</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Earn eco points</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span>Track progress</span>
          </div>
        </div>
      </div>

      {!selectedCategory ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(categories).map(([key, category]) => {
            const IconComponent = category.icon
            return (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className="card hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center group bg-gradient-to-br from-white to-eco-50 border-2 border-transparent hover:border-eco-300"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-eco-100 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 transform scale-150"></div>
                  <IconComponent className="h-12 w-12 text-eco-600 mx-auto mb-4 group-hover:scale-125 group-hover:text-eco-700 transition-all duration-300 relative z-10" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-eco-800 transition-colors">{category.title}</h3>
                <p className="text-sm text-gray-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Track your {category.title.toLowerCase()}</p>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="card max-w-3xl mx-auto bg-gradient-to-br from-white to-eco-50 border-2 border-eco-200">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              {React.createElement(categories[selectedCategory].icon, { className: "h-8 w-8 text-eco-600" })}
              <h2 className="text-2xl font-bold text-gray-900">
                {categories[selectedCategory].title}
              </h2>
            </div>
            <button
              onClick={() => setSelectedCategory('')}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-eco-600 hover:bg-eco-100 rounded-lg transition-all duration-200"
            >
              <span>← Back</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {categories[selectedCategory].options.map((option) => {
              const IconComponent = option.icon
              const currentValue = habitData[option.id] || 0
              const footprint = (currentValue * option.factor).toFixed(2)
              return (
                <div key={option.id} className="group p-6 border-2 border-eco-200 rounded-xl hover:border-eco-400 hover:shadow-lg transition-all duration-300 bg-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-eco-100 rounded-lg group-hover:bg-eco-200 transition-colors">
                        <IconComponent className="h-5 w-5 text-eco-600" />
                      </div>
                      <label className="text-lg font-medium text-gray-800">
                        {option.label}
                      </label>
                    </div>
                    <div className="flex items-center space-x-2 text-right">
                      <TrendingUp className="h-4 w-4 text-eco-500" />
                      <span className={`text-lg font-bold transition-all duration-300 ${
                        footprint > 0 ? 'text-eco-600' : 'text-gray-400'
                      }`}>
                        {footprint} kg CO₂
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <button
                      type="button"
                      onClick={() => decrementValue(option.id)}
                      className="p-2 rounded-lg bg-gray-100 hover:bg-red-100 hover:text-red-600 transition-all duration-200 disabled:opacity-50"
                      disabled={currentValue <= 0}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    
                    <div className="flex-1 relative">
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={currentValue || ''}
                        onChange={(e) => handleInputChange(option.id, e.target.value)}
                        className="w-full px-4 py-3 text-center text-lg font-semibold border-2 border-eco-300 rounded-lg focus:ring-2 focus:ring-eco-500 focus:border-transparent transition-all duration-200"
                        placeholder="0"
                      />
                      {currentValue > 0 && (
                        <div className="absolute -top-2 -right-2 bg-eco-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                          Active
                        </div>
                      )}
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => incrementValue(option.id)}
                      className="p-2 rounded-lg bg-gray-100 hover:bg-eco-100 hover:text-eco-600 transition-all duration-200"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  
                  {currentValue > 0 && (
                    <div className="mt-3 p-2 bg-eco-50 rounded-lg border border-eco-200">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Impact Factor: {option.factor} kg CO₂</span>
                        <span className="text-eco-600 font-medium">{currentValue} × {option.factor} = {footprint} kg</span>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}

            <div className={`bg-gradient-to-r from-eco-100 to-blue-100 border-2 border-eco-300 rounded-xl p-6 transition-all duration-500 ${
              animateFootprint ? 'scale-105 shadow-lg' : 'scale-100'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-white rounded-full shadow-md">
                    <Leaf className="h-6 w-6 text-eco-600" />
                  </div>
                  <div>
                    <span className="text-lg font-semibold text-gray-900">Total Carbon Footprint</span>
                    <p className="text-sm text-gray-600">Environmental impact of your activities</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-3xl font-bold transition-all duration-300 ${
                    calculateFootprint() > 0 ? 'text-eco-600' : 'text-gray-400'
                  }`}>
                    {calculateFootprint().toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-600">kg CO₂</div>
                  {calculateFootprint() > 0 && (
                    <div className="mt-1 text-xs text-eco-600 animate-pulse">
                      ⚡ Impact calculated
                    </div>
                  )}
                </div>
              </div>
              
              <ImpactVisualizer footprint={calculateFootprint()} />
            </div>

            <button
              type="submit"
              disabled={loading || calculateFootprint() === 0}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 transform ${
                calculateFootprint() > 0
                  ? 'bg-gradient-to-r from-eco-600 to-green-600 hover:from-eco-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-1'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              } disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Calculating Impact...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Leaf className="h-5 w-5" />
                  <span>Log My Eco Impact</span>
                  {calculateFootprint() > 0 && <span className="animate-pulse">✨</span>}
                </div>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default HabitLogger