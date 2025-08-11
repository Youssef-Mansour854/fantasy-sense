'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Brain, Target, Users, Zap, Settings, TrendingUp } from 'lucide-react'
import Link from 'next/link'

// Mock optimized team data
const optimizedTeam = {
  totalCost: 99.8,
  predictedPoints: 89.4,
  formation: '3-5-2',
  players: {
    goalkeepers: [
      { name: 'Alisson', team: 'LIV', price: 5.5, predictedPoints: 6.2 },
      { name: 'Flekken', team: 'BRE', price: 4.5, predictedPoints: 4.8 }
    ],
    defenders: [
      { name: 'Alexander-Arnold', team: 'LIV', price: 7.2, predictedPoints: 8.1 },
      { name: 'Gabriel', team: 'ARS', price: 5.8, predictedPoints: 6.9 },
      { name: 'Dunk', team: 'BRI', price: 4.8, predictedPoints: 5.4 },
      { name: 'Robinson', team: 'FUL', price: 4.2, predictedPoints: 4.6 },
      { name: 'Mykolenko', team: 'EVE', price: 4.0, predictedPoints: 4.2 }
    ],
    midfielders: [
      { name: 'Salah', team: 'LIV', price: 13.0, predictedPoints: 12.4 },
      { name: 'Palmer', team: 'CHE', price: 6.8, predictedPoints: 8.7 },
      { name: 'Saka', team: 'ARS', price: 8.8, predictedPoints: 8.9 },
      { name: 'Bruno Fernandes', team: 'MUN', price: 8.4, predictedPoints: 9.6 },
      { name: 'Gibbs-White', team: 'NFO', price: 6.2, predictedPoints: 6.8 }
    ],
    forwards: [
      { name: 'Haaland', team: 'MCI', price: 14.2, predictedPoints: 11.8 },
      { name: 'Watkins', team: 'AVL', price: 9.0, predictedPoints: 8.2 },
      { name: 'Welbeck', team: 'BRI', price: 5.8, predictedPoints: 6.1 }
    ]
  }
}

export default function TeamOptimizerPage() {
  const [budget, setBudget] = useState([100])
  const [prioritizeForm, setPrioritizeForm] = useState(true)
  const [avoidRotation, setAvoidRotation] = useState(true)
  const [includeDoubleGameweek, setIncludeDoubleGameweek] = useState(false)
  const [isOptimizing, setIsOptimizing] = useState(false)

  const handleOptimize = () => {
    setIsOptimizing(true)
    // Simulate optimization process
    setTimeout(() => {
      setIsOptimizing(false)
    }, 3000)
  }

  const getPositionPlayers = (position: string) => {
    switch (position) {
      case 'GKP': return optimizedTeam.players.goalkeepers
      case 'DEF': return optimizedTeam.players.defenders
      case 'MID': return optimizedTeam.players.midfielders
      case 'FWD': return optimizedTeam.players.forwards
      default: return []
    }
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
              <Link href="/predictions" className="text-gray-600 hover:text-green-600">Predictions</Link>
              <Link href="/team-optimizer" className="text-green-600 font-medium">Team Optimizer</Link>
              <Link href="/player-comparison" className="text-gray-600 hover:text-green-600">Compare Players</Link>
              <Link href="/insights" className="text-gray-600 hover:text-green-600">Insights</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Team Optimizer</h1>
          <p className="text-gray-600">Generate the optimal FPL team using advanced algorithms</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Optimization Settings */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="mr-2 h-5 w-5 text-blue-600" />
                  Optimization Settings
                </CardTitle>
                <CardDescription>
                  Customize your team optimization preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-sm font-medium">Budget: £{budget[0]}m</Label>
                  <Slider
                    value={budget}
                    onValueChange={setBudget}
                    max={100}
                    min={80}
                    step={0.5}
                    className="mt-2"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="form" className="text-sm font-medium">
                      Prioritize Current Form
                    </Label>
                    <Switch
                      id="form"
                      checked={prioritizeForm}
                      onCheckedChange={setPrioritizeForm}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="rotation" className="text-sm font-medium">
                      Avoid Rotation Risk
                    </Label>
                    <Switch
                      id="rotation"
                      checked={avoidRotation}
                      onCheckedChange={setAvoidRotation}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="double" className="text-sm font-medium">
                      Include Double Gameweek
                    </Label>
                    <Switch
                      id="double"
                      checked={includeDoubleGameweek}
                      onCheckedChange={setIncludeDoubleGameweek}
                    />
                  </div>
                </div>

                <Button 
                  onClick={handleOptimize} 
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={isOptimizing}
                >
                  {isOptimizing ? (
                    <>
                      <Zap className="mr-2 h-4 w-4 animate-spin" />
                      Optimizing...
                    </>
                  ) : (
                    <>
                      <Target className="mr-2 h-4 w-4" />
                      Optimize Team
                    </>
                  )}
                </Button>

                {/* Team Stats */}
                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-3">Optimized Team Stats</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Cost</span>
                      <span className="text-sm font-medium">£{optimizedTeam.totalCost}m</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Predicted Points</span>
                      <span className="text-sm font-medium text-green-600">{optimizedTeam.predictedPoints}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Formation</span>
                      <span className="text-sm font-medium">{optimizedTeam.formation}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Remaining Budget</span>
                      <span className="text-sm font-medium">£{(budget[0] - optimizedTeam.totalCost).toFixed(1)}m</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Optimized Team Display */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5 text-green-600" />
                  Optimized Team
                </CardTitle>
                <CardDescription>
                  AI-generated optimal team for Gameweek 15
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="formation" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="formation">Formation View</TabsTrigger>
                    <TabsTrigger value="list">List View</TabsTrigger>
                  </TabsList>

                  <TabsContent value="formation" className="mt-6">
                    {/* Formation Display */}
                    <div className="bg-green-100 rounded-lg p-6 min-h-96 relative">
                      {/* Goalkeepers */}
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                        <div className="bg-yellow-200 rounded-lg p-2 text-center min-w-24">
                          <p className="text-xs font-medium">{optimizedTeam.players.goalkeepers[0].name}</p>
                          <p className="text-xs text-gray-600">{optimizedTeam.players.goalkeepers[0].predictedPoints} pts</p>
                        </div>
                      </div>

                      {/* Defenders */}
                      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-4">
                        {optimizedTeam.players.defenders.slice(0, 3).map((player, index) => (
                          <div key={index} className="bg-blue-200 rounded-lg p-2 text-center min-w-20">
                            <p className="text-xs font-medium">{player.name.split(' ').pop()}</p>
                            <p className="text-xs text-gray-600">{player.predictedPoints} pts</p>
                          </div>
                        ))}
                      </div>

                      {/* Midfielders */}
                      <div className="absolute bottom-36 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        {optimizedTeam.players.midfielders.slice(0, 5).map((player, index) => (
                          <div key={index} className="bg-green-200 rounded-lg p-2 text-center min-w-16">
                            <p className="text-xs font-medium">{player.name.split(' ').pop()}</p>
                            <p className="text-xs text-gray-600">{player.predictedPoints} pts</p>
                          </div>
                        ))}
                      </div>

                      {/* Forwards */}
                      <div className="absolute bottom-52 left-1/2 transform -translate-x-1/2 flex space-x-8">
                        {optimizedTeam.players.forwards.slice(0, 2).map((player, index) => (
                          <div key={index} className="bg-red-200 rounded-lg p-2 text-center min-w-20">
                            <p className="text-xs font-medium">{player.name.split(' ').pop()}</p>
                            <p className="text-xs text-gray-600">{player.predictedPoints} pts</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="list" className="mt-6">
                    <div className="space-y-6">
                      {['GKP', 'DEF', 'MID', 'FWD'].map((position) => (
                        <div key={position}>
                          <h4 className="font-semibold mb-3 flex items-center">
                            {position === 'GKP' && 'Goalkeepers'}
                            {position === 'DEF' && 'Defenders'}
                            {position === 'MID' && 'Midfielders'}
                            {position === 'FWD' && 'Forwards'}
                            <Badge variant="secondary" className="ml-2">
                              {getPositionPlayers(position).length}
                            </Badge>
                          </h4>
                          <div className="space-y-2">
                            {getPositionPlayers(position).map((player, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                    <span className="text-xs font-medium">{player.team}</span>
                                  </div>
                                  <div>
                                    <h5 className="font-medium">{player.name}</h5>
                                    <p className="text-sm text-gray-600">{player.team}</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="flex items-center space-x-2">
                                    <Badge variant="outline">{player.predictedPoints} pts</Badge>
                                    <Badge variant="secondary">£{player.price}m</Badge>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Optimization Insights */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5 text-purple-600" />
                  Optimization Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium text-green-800 mb-2">Key Strengths</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• High-scoring midfield with Salah & Bruno</li>
                      <li>• Premium forwards in great form</li>
                      <li>• Balanced defense with attacking returns</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">Optimization Strategy</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Maximized points per million spent</li>
                      <li>• Prioritized players with easy fixtures</li>
                      <li>• Avoided rotation-prone players</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
