'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Brain, Search, TrendingUp, Target, Users, Zap } from 'lucide-react'
import Link from 'next/link'

// Mock player data for comparison
const playersDatabase = [
  {
    id: 1,
    name: 'Mohamed Salah',
    team: 'LIV',
    position: 'MID',
    price: 13.0,
    predictedPoints: 12.4,
    form: 8.2,
    goals: 12,
    assists: 8,
    minutes: 1350,
    shots: 45,
    keyPasses: 32,
    cleanSheets: 0,
    saves: 0,
    bonus: 15
  },
  {
    id: 2,
    name: 'Bukayo Saka',
    team: 'ARS',
    position: 'MID',
    price: 8.8,
    predictedPoints: 8.9,
    form: 6.8,
    goals: 8,
    assists: 10,
    minutes: 1280,
    shots: 38,
    keyPasses: 28,
    cleanSheets: 0,
    saves: 0,
    bonus: 12
  },
  {
    id: 3,
    name: 'Cole Palmer',
    team: 'CHE',
    position: 'MID',
    price: 6.8,
    predictedPoints: 8.7,
    form: 7.4,
    goals: 9,
    assists: 6,
    minutes: 1200,
    shots: 42,
    keyPasses: 25,
    cleanSheets: 0,
    saves: 0,
    bonus: 10
  },
  {
    id: 4,
    name: 'Erling Haaland',
    team: 'MCI',
    position: 'FWD',
    price: 14.2,
    predictedPoints: 11.8,
    form: 7.8,
    goals: 15,
    assists: 2,
    minutes: 1180,
    shots: 52,
    keyPasses: 8,
    cleanSheets: 0,
    saves: 0,
    bonus: 18
  },
  {
    id: 5,
    name: 'Alexander Isak',
    team: 'NEW',
    position: 'FWD',
    price: 8.5,
    predictedPoints: 7.6,
    form: 6.2,
    goals: 10,
    assists: 3,
    minutes: 1100,
    shots: 35,
    keyPasses: 12,
    cleanSheets: 0,
    saves: 0,
    bonus: 8
  }
]

export default function PlayerComparisonPage() {
  const [player1, setPlayer1] = useState<any>(null)
  const [player2, setPlayer2] = useState<any>(null)
  const [searchTerm1, setSearchTerm1] = useState('')
  const [searchTerm2, setSearchTerm2] = useState('')
  const [filteredPlayers1, setFilteredPlayers1] = useState(playersDatabase)
  const [filteredPlayers2, setFilteredPlayers2] = useState(playersDatabase)

  const handleSearch1 = (term: string) => {
    setSearchTerm1(term)
    const filtered = playersDatabase.filter(player =>
      player.name.toLowerCase().includes(term.toLowerCase())
    )
    setFilteredPlayers1(filtered)
  }

  const handleSearch2 = (term: string) => {
    setSearchTerm2(term)
    const filtered = playersDatabase.filter(player =>
      player.name.toLowerCase().includes(term.toLowerCase())
    )
    setFilteredPlayers2(filtered)
  }

  const selectPlayer1 = (playerId: string) => {
    const selected = playersDatabase.find(p => p.id.toString() === playerId)
    setPlayer1(selected)
  }

  const selectPlayer2 = (playerId: string) => {
    const selected = playersDatabase.find(p => p.id.toString() === playerId)
    setPlayer2(selected)
  }

  const getComparisonColor = (value1: number, value2: number, higherIsBetter: boolean = true) => {
    if (value1 === value2) return 'text-gray-600'
    const isPlayer1Better = higherIsBetter ? value1 > value2 : value1 < value2
    return isPlayer1Better ? 'text-green-600' : 'text-red-600'
  }

  const ComparisonStat = ({ label, value1, value2, higherIsBetter = true, suffix = '' }: {
    label: string
    value1: number
    value2: number
    higherIsBetter?: boolean
    suffix?: string
  }) => (
    <div className="flex justify-between items-center py-2 border-b border-gray-100">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <div className="flex space-x-8">
        <span className={`text-sm font-semibold ${getComparisonColor(value1, value2, higherIsBetter)}`}>
          {value1}{suffix}
        </span>
        <span className={`text-sm font-semibold ${getComparisonColor(value2, value1, higherIsBetter)}`}>
          {value2}{suffix}
        </span>
      </div>
    </div>
  )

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
              <Link href="/predictions" className="text-gray-600 hover:text-green-600">Predictions</Link>
              <Link href="/team-optimizer" className="text-gray-600 hover:text-green-600">Team Optimizer</Link>
              <Link href="/player-comparison" className="text-green-600 font-medium">Compare Players</Link>
              <Link href="/insights" className="text-gray-600 hover:text-green-600">Insights</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Player Comparison Tool</h1>
          <p className="text-gray-600">Compare players side-by-side with AI-powered insights</p>
        </div>

        {/* Player Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Player 1 Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Select Player 1</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search for a player..."
                    value={searchTerm1}
                    onChange={(e) => handleSearch1(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select onValueChange={selectPlayer1}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a player" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredPlayers1.map((player) => (
                      <SelectItem key={player.id} value={player.id.toString()}>
                        {player.name} ({player.team}) - £{player.price}m
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {player1 && (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{player1.name}</h4>
                        <p className="text-sm text-gray-600">{player1.team} - {player1.position}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{player1.predictedPoints} pts</Badge>
                        <p className="text-sm text-gray-600 mt-1">£{player1.price}m</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Player 2 Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Select Player 2</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search for a player..."
                    value={searchTerm2}
                    onChange={(e) => handleSearch2(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select onValueChange={selectPlayer2}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a player" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredPlayers2.map((player) => (
                      <SelectItem key={player.id} value={player.id.toString()}>
                        {player.name} ({player.team}) - £{player.price}m
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {player2 && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{player2.name}</h4>
                        <p className="text-sm text-gray-600">{player2.team} - {player2.position}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{player2.predictedPoints} pts</Badge>
                        <p className="text-sm text-gray-600 mt-1">£{player2.price}m</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Comparison Results */}
        {player1 && player2 && (
          <div className="space-y-6">
            {/* Header Comparison */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5 text-purple-600" />
                  Player Comparison
                </CardTitle>
                <CardDescription>
                  Detailed comparison between {player1.name} and {player2.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Player 1 Card */}
                  <div className="p-6 bg-green-50 rounded-lg">
                    <div className="text-center mb-4">
                      <h3 className="text-xl font-bold">{player1.name}</h3>
                      <p className="text-gray-600">{player1.team} - {player1.position}</p>
                      <div className="flex justify-center space-x-2 mt-2">
                        <Badge className="bg-green-100 text-green-800">£{player1.price}m</Badge>
                        <Badge variant="outline">{player1.predictedPoints} pts</Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Form Rating</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={player1.form * 10} className="w-16 h-2" />
                          <span className="text-sm font-medium">{player1.form}</span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Value (pts/£m)</span>
                        <span className="text-sm font-medium">{(player1.predictedPoints / player1.price).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Player 2 Card */}
                  <div className="p-6 bg-blue-50 rounded-lg">
                    <div className="text-center mb-4">
                      <h3 className="text-xl font-bold">{player2.name}</h3>
                      <p className="text-gray-600">{player2.team} - {player2.position}</p>
                      <div className="flex justify-center space-x-2 mt-2">
                        <Badge className="bg-blue-100 text-blue-800">£{player2.price}m</Badge>
                        <Badge variant="outline">{player2.predictedPoints} pts</Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Form Rating</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={player2.form * 10} className="w-16 h-2" />
                          <span className="text-sm font-medium">{player2.form}</span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Value (pts/£m)</span>
                        <span className="text-sm font-medium">{(player2.predictedPoints / player2.price).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Stats Comparison */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5 text-green-600" />
                  Statistical Comparison
                </CardTitle>
                <CardDescription>
                  Season statistics and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Basic Stats */}
                  <div>
                    <h4 className="font-semibold mb-4 flex items-center justify-between">
                      <span>Basic Statistics</span>
                      <div className="flex space-x-4 text-sm text-gray-500">
                        <span>{player1.name}</span>
                        <span>{player2.name}</span>
                      </div>
                    </h4>
                    <div className="space-y-1">
                      <ComparisonStat label="Goals" value1={player1.goals} value2={player2.goals} />
                      <ComparisonStat label="Assists" value1={player1.assists} value2={player2.assists} />
                      <ComparisonStat label="Minutes Played" value1={player1.minutes} value2={player2.minutes} />
                      <ComparisonStat label="Bonus Points" value1={player1.bonus} value2={player2.bonus} />
                      <ComparisonStat label="Price" value1={player1.price} value2={player2.price} higherIsBetter={false} suffix="m" />
                    </div>
                  </div>

                  {/* Advanced Stats */}
                  <div>
                    <h4 className="font-semibold mb-4 flex items-center justify-between">
                      <span>Advanced Metrics</span>
                      <div className="flex space-x-4 text-sm text-gray-500">
                        <span>{player1.name}</span>
                        <span>{player2.name}</span>
                      </div>
                    </h4>
                    <div className="space-y-1">
                      <ComparisonStat label="Shots" value1={player1.shots} value2={player2.shots} />
                      <ComparisonStat label="Key Passes" value1={player1.keyPasses} value2={player2.keyPasses} />
                      <ComparisonStat label="Form Rating" value1={player1.form} value2={player2.form} />
                      <ComparisonStat label="Predicted Points" value1={player1.predictedPoints} value2={player2.predictedPoints} />
                      <ComparisonStat 
                        label="Value (pts/£m)" 
                        value1={parseFloat((player1.predictedPoints / player1.price).toFixed(2))} 
                        value2={parseFloat((player2.predictedPoints / player2.price).toFixed(2))} 
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="mr-2 h-5 w-5 text-purple-600" />
                  AI Insights & Recommendation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-3 text-green-700">
                      {player1.name} - Strengths
                    </h4>
                    <ul className="text-sm space-y-1">
                      {player1.goals > player2.goals && <li>• Higher goal scoring rate</li>}
                      {player1.assists > player2.assists && <li>• More assists provided</li>}
                      {player1.form > player2.form && <li>• Better current form</li>}
                      {player1.predictedPoints > player2.predictedPoints && <li>• Higher predicted points</li>}
                      {(player1.predictedPoints / player1.price) > (player2.predictedPoints / player2.price) && <li>• Better value for money</li>}
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold mb-3 text-blue-700">
                      {player2.name} - Strengths
                    </h4>
                    <ul className="text-sm space-y-1">
                      {player2.goals > player1.goals && <li>• Higher goal scoring rate</li>}
                      {player2.assists > player1.assists && <li>• More assists provided</li>}
                      {player2.form > player1.form && <li>• Better current form</li>}
                      {player2.predictedPoints > player1.predictedPoints && <li>• Higher predicted points</li>}
                      {(player2.predictedPoints / player2.price) > (player1.predictedPoints / player1.price) && <li>• Better value for money</li>}
                      {player2.price < player1.price && <li>• More budget-friendly option</li>}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold mb-2 text-purple-800 flex items-center">
                    <Target className="mr-2 h-4 w-4" />
                    AI Recommendation
                  </h4>
                  <p className="text-sm text-purple-700">
                    {player1.predictedPoints > player2.predictedPoints ? (
                      <>
                        <strong>{player1.name}</strong> is recommended based on higher predicted points ({player1.predictedPoints} vs {player2.predictedPoints}). 
                        {player1.form > player2.form && " Additionally, they're in better current form."}
                        {(player1.predictedPoints / player1.price) > (player2.predictedPoints / player2.price) && " They also offer better value for money."}
                      </>
                    ) : (
                      <>
                        <strong>{player2.name}</strong> is recommended based on higher predicted points ({player2.predictedPoints} vs {player1.predictedPoints}). 
                        {player2.form > player1.form && " Additionally, they're in better current form."}
                        {(player2.predictedPoints / player2.price) > (player1.predictedPoints / player1.price) && " They also offer better value for money."}
                      </>
                    )}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Empty State */}
        {(!player1 || !player2) && (
          <Card>
            <CardContent className="py-12">
              <div className="text-center">
                <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Select Two Players to Compare
                </h3>
                <p className="text-gray-600">
                  Choose players from the dropdowns above to see detailed comparisons and AI insights
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
