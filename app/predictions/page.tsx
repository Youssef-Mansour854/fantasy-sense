'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Brain, TrendingUp, Search, Filter, ArrowUpDown } from 'lucide-react'
import Link from 'next/link'

// Mock data for predictions
const playerPredictions = [
  { id: 1, name: 'Mohamed Salah', team: 'LIV', position: 'MID', predictedPoints: 12.4, price: 13.0, confidence: 92, form: 'Excellent', fixture: 'vs BUR (H)', difficulty: 2 },
  { id: 2, name: 'Erling Haaland', team: 'MCI', position: 'FWD', predictedPoints: 11.8, price: 14.2, confidence: 89, form: 'Good', fixture: 'vs SHU (A)', difficulty: 2 },
  { id: 3, name: 'Bruno Fernandes', team: 'MUN', position: 'MID', predictedPoints: 9.6, price: 8.4, confidence: 85, form: 'Good', fixture: 'vs NEW (H)', difficulty: 3 },
  { id: 4, name: 'Bukayo Saka', team: 'ARS', position: 'MID', predictedPoints: 8.9, price: 8.8, confidence: 82, form: 'Average', fixture: 'vs BRI (A)', difficulty: 3 },
  { id: 5, name: 'Cole Palmer', team: 'CHE', position: 'MID', predictedPoints: 8.7, price: 6.8, confidence: 88, form: 'Excellent', fixture: 'vs EVE (H)', difficulty: 2 },
  { id: 6, name: 'Ollie Watkins', team: 'AVL', position: 'FWD', predictedPoints: 8.2, price: 9.0, confidence: 79, form: 'Good', fixture: 'vs WOL (A)', difficulty: 3 },
  { id: 7, name: 'Son Heung-min', team: 'TOT', position: 'MID', predictedPoints: 7.9, price: 9.8, confidence: 76, form: 'Average', fixture: 'vs FUL (H)', difficulty: 3 },
  { id: 8, name: 'Alexander Isak', team: 'NEW', position: 'FWD', predictedPoints: 7.6, price: 8.5, confidence: 81, form: 'Good', fixture: 'vs MUN (A)', difficulty: 4 },
]

export default function PredictionsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [positionFilter, setPositionFilter] = useState('all')
  const [sortBy, setSortBy] = useState('predicted-points')
  const [filteredPlayers, setFilteredPlayers] = useState(playerPredictions)

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    filterPlayers(term, positionFilter, sortBy)
  }

  const handlePositionFilter = (position: string) => {
    setPositionFilter(position)
    filterPlayers(searchTerm, position, sortBy)
  }

  const handleSort = (sortOption: string) => {
    setSortBy(sortOption)
    filterPlayers(searchTerm, positionFilter, sortOption)
  }

  const filterPlayers = (search: string, position: string, sort: string) => {
    let filtered = playerPredictions.filter(player => 
      player.name.toLowerCase().includes(search.toLowerCase()) &&
      (position === 'all' || player.position === position)
    )

    // Sort players
    filtered.sort((a, b) => {
      switch (sort) {
        case 'predicted-points':
          return b.predictedPoints - a.predictedPoints
        case 'confidence':
          return b.confidence - a.confidence
        case 'price':
          return a.price - b.price
        case 'value':
          return (b.predictedPoints / b.price) - (a.predictedPoints / a.price)
        default:
          return 0
      }
    })

    setFilteredPlayers(filtered)
  }

  const getFormColor = (form: string) => {
    switch (form) {
      case 'Excellent': return 'bg-green-100 text-green-800'
      case 'Good': return 'bg-blue-100 text-blue-800'
      case 'Average': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return 'bg-green-100 text-green-800'
    if (difficulty === 3) return 'bg-yellow-100 text-yellow-800'
    return 'bg-red-100 text-red-800'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-green-600" />
              <Link href="/" className="text-2xl font-bold text-gray-900">FPL Genie</Link>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-green-600">Dashboard</Link>
              <Link href="/predictions" className="text-green-600 font-medium">Predictions</Link>
              <Link href="/team-optimizer" className="text-gray-600 hover:text-green-600">Team Optimizer</Link>
              <Link href="/player-comparison" className="text-gray-600 hover:text-green-600">Compare Players</Link>
              <Link href="/insights" className="text-gray-600 hover:text-green-600">Insights</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Player Predictions</h1>
          <p className="text-gray-600">Gameweek 15 predictions powered by advanced machine learning</p>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search players..."
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={positionFilter} onValueChange={handlePositionFilter}>
                <SelectTrigger className="w-full md:w-40">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Position" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Positions</SelectItem>
                  <SelectItem value="GKP">Goalkeepers</SelectItem>
                  <SelectItem value="DEF">Defenders</SelectItem>
                  <SelectItem value="MID">Midfielders</SelectItem>
                  <SelectItem value="FWD">Forwards</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={handleSort}>
                <SelectTrigger className="w-full md:w-48">
                  <ArrowUpDown className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="predicted-points">Predicted Points</SelectItem>
                  <SelectItem value="confidence">Confidence</SelectItem>
                  <SelectItem value="price">Price (Low to High)</SelectItem>
                  <SelectItem value="value">Value (Points/£)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Predictions Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="mr-2 h-5 w-5 text-green-600" />
              Player Predictions
            </CardTitle>
            <CardDescription>
              AI-powered predictions for Gameweek 15 based on form, fixtures, and historical data
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredPlayers.map((player, index) => (
                <div key={player.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <span className="text-gray-600 font-bold text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{player.name}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        <Badge variant="outline" className="text-xs">{player.team}</Badge>
                        <Badge variant="secondary" className="text-xs">{player.position}</Badge>
                        <Badge className={`text-xs ${getFormColor(player.form)}`}>{player.form}</Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Fixture</p>
                      <div className="flex items-center space-x-1">
                        <span className="text-sm font-medium">{player.fixture}</span>
                        <Badge className={`text-xs ${getDifficultyColor(player.difficulty)}`}>
                          {player.difficulty}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Predicted Points</p>
                      <span className="text-lg font-bold text-green-600">{player.predictedPoints}</span>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Price</p>
                      <span className="text-sm font-medium">£{player.price}m</span>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Value</p>
                      <span className="text-sm font-medium">{(player.predictedPoints / player.price).toFixed(2)}</span>
                    </div>
                    
                    <div className="text-center min-w-20">
                      <p className="text-xs text-gray-500">Confidence</p>
                      <div className="flex items-center space-x-2">
                        <Progress value={player.confidence} className="w-16 h-2" />
                        <span className="text-xs font-medium">{player.confidence}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Model Info */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Brain className="mr-2 h-5 w-5 text-blue-600" />
              How Our AI Works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Data Sources</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Player statistics & form</li>
                  <li>• Fixture difficulty ratings</li>
                  <li>• Team performance metrics</li>
                  <li>• Historical match data</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">ML Algorithms</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• XGBoost regression models</li>
                  <li>• Neural networks</li>
                  <li>• Ensemble methods</li>
                  <li>• Time series analysis</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Accuracy</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 85%+ prediction accuracy</li>
                  <li>• Updated every 6 hours</li>
                  <li>• Validated on 3+ seasons</li>
                  <li>• Confidence intervals</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
