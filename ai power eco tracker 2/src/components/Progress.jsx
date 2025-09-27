import React, { useState, useEffect } from 'react'
import { Line, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import { TrendingDown, Calendar, Award, Target } from 'lucide-react'
import axios from 'axios'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

const Progress = () => {
  const [timeframe, setTimeframe] = useState('week')
  const [progressData, setProgressData] = useState({
    chartData: [],
    categoryBreakdown: {},
    achievements: [],
    totalReduction: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProgressData()
  }, [timeframe])

  const fetchProgressData = async () => {
    try {
      const response = await axios.get(`/api/progress/${timeframe}`)
      setProgressData(response.data)
    } catch (error) {
      console.error('Error fetching progress data:', error)
    } finally {
      setLoading(false)
    }
  }

  const lineChartData = {
    labels: progressData.chartData.map(d => d.date),
    datasets: [
      {
        label: 'Daily Carbon Footprint (kg CO₂)',
        data: progressData.chartData.map(d => d.footprint),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        borderWidth: 3,
        pointBackgroundColor: 'rgb(34, 197, 94)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4,
        fill: true,
        shadowOffsetX: 3,
        shadowOffsetY: 3,
        shadowBlur: 10,
        shadowColor: 'rgba(34, 197, 94, 0.3)'
      }
    ]
  }

  const doughnutData = {
    labels: Object.keys(progressData.categoryBreakdown),
    datasets: [
      {
        data: Object.values(progressData.categoryBreakdown),
        backgroundColor: [
          '#22c55e',
          '#3b82f6',
          '#f59e0b',
          '#ef4444',
          '#8b5cf6'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: `Carbon Footprint Trend (${timeframe})`
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'kg CO₂'
        }
      }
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
      <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-eco-600 to-green-600 bg-clip-text text-transparent">Your Progress</h1>
          <p className="text-gray-600 mt-2">Track your environmental impact over time</p>
        </div>
        <div className="flex space-x-2 bg-gray-100 p-1 rounded-xl">
          {['week', 'month', 'year'].map((period) => (
            <button
              key={period}
              onClick={() => setTimeframe(period)}
              className={`px-6 py-3 rounded-lg capitalize font-medium transition-all duration-300 transform ${
                timeframe === period
                  ? 'bg-gradient-to-r from-eco-600 to-green-600 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:bg-white hover:shadow-md hover:scale-102'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <TrendingDown className="h-8 w-8 text-eco-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900">{progressData.totalReduction.toFixed(1)}%</h3>
          <p className="text-gray-600">Carbon Reduction</p>
        </div>

        <div className="card text-center">
          <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900">{progressData.chartData.length}</h3>
          <p className="text-gray-600">Days Tracked</p>
        </div>

        <div className="card text-center">
          <Award className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
          <h3 className="text-2xl font-bold text-gray-900">{progressData.achievements.length}</h3>
          <p className="text-gray-600">Achievements</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Line Chart */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Footprint Trend</h3>
          {progressData.chartData.length > 0 ? (
            <Line data={lineChartData} options={chartOptions} />
          ) : (
            <div className="text-center py-8 text-gray-500">
              No data available for the selected timeframe
            </div>
          )}
        </div>

        {/* Category Breakdown */}
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Category Breakdown</h3>
          {Object.keys(progressData.categoryBreakdown).length > 0 ? (
            <div className="h-64">
              <Doughnut data={doughnutData} options={{ maintainAspectRatio: false }} />
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No category data available
            </div>
          )}
        </div>
      </div>

      {/* Achievements */}
      {progressData.achievements.length > 0 && (
        <div className="card">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {progressData.achievements.map((achievement, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-eco-50 rounded-lg">
                <Award className="h-6 w-6 text-eco-600" />
                <div>
                  <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Goals */}
      <div className="card">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Sustainability Goals</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Target className="h-5 w-5 text-eco-600" />
              <span className="font-medium text-gray-900">Reduce weekly footprint by 20%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div className="bg-eco-600 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
              <span className="text-sm text-gray-600">65%</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Target className="h-5 w-5 text-eco-600" />
              <span className="font-medium text-gray-900">Use public transport 3x per week</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div className="bg-eco-600 h-2 rounded-full" style={{ width: '80%' }}></div>
              </div>
              <span className="text-sm text-gray-600">80%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Progress