import React, { useState } from 'react'
import { Plus, X, Zap, Car, Utensils, ShoppingBag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const actions = [
    { icon: Car, label: 'Transport', category: 'transport', color: 'bg-blue-500' },
    { icon: Utensils, label: 'Food', category: 'food', color: 'bg-green-500' },
    { icon: Zap, label: 'Energy', category: 'energy', color: 'bg-yellow-500' },
    { icon: ShoppingBag, label: 'Shopping', category: 'shopping', color: 'bg-purple-500' }
  ]

  const handleQuickLog = (category) => {
    navigate('/log-habits', { state: { selectedCategory: category } })
    setIsOpen(false)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className={`flex flex-col-reverse items-end space-y-reverse space-y-3 transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        {actions.map((action, index) => (
          <button
            key={action.category}
            onClick={() => handleQuickLog(action.category)}
            className={`${action.color} text-white p-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200`}
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            <action.icon className="h-5 w-5" />
          </button>
        ))}
      </div>
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`${isOpen ? 'bg-red-500 rotate-45' : 'bg-eco-600'} text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 mt-3`}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
      </button>
    </div>
  )
}

export default FloatingActionButton