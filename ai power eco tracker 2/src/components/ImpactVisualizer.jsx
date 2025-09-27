import React from 'react'
import { TreePine, Car, Home, Droplets } from 'lucide-react'

const ImpactVisualizer = ({ footprint }) => {
  const getEquivalents = (co2) => {
    return {
      trees: Math.ceil(co2 / 0.048), // Trees needed to offset (48kg CO2/year per tree)
      miles: Math.ceil(co2 * 2.2), // Miles driven equivalent
      homes: Math.ceil(co2 / 6.8), // Days of home energy use
      water: Math.ceil(co2 * 120) // Gallons of water heated
    }
  }

  const equivalents = getEquivalents(footprint)

  const impacts = [
    {
      icon: TreePine,
      value: equivalents.trees,
      unit: 'trees needed',
      description: 'to offset this CO₂',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: Car,
      value: equivalents.miles,
      unit: 'miles driven',
      description: 'equivalent impact',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Home,
      value: equivalents.homes,
      unit: 'days of home energy',
      description: 'equivalent usage',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      icon: Droplets,
      value: equivalents.water,
      unit: 'gallons of water',
      description: 'heated equivalent',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-100'
    }
  ]

  if (footprint === 0) return null

  return (
    <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-eco-50 rounded-xl border border-eco-200">
      <h4 className="text-lg font-semibold text-gray-900 mb-4 text-center">
        🌍 Your Impact Visualized
      </h4>
      <div className="grid grid-cols-2 gap-4">
        {impacts.map((impact, index) => (
          <div
            key={index}
            className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`p-2 rounded-lg ${impact.bgColor}`}>
              <impact.icon className={`h-5 w-5 ${impact.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className={`text-lg font-bold ${impact.color}`}>
                {impact.value}
              </div>
              <div className="text-xs text-gray-600 leading-tight">
                {impact.unit}
              </div>
              <div className="text-xs text-gray-500">
                {impact.description}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-center text-sm text-gray-600">
        <span className="inline-flex items-center space-x-1">
          <span>💡</span>
          <span>Small changes make a big difference!</span>
        </span>
      </div>
    </div>
  )
}

export default ImpactVisualizer