'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TrendingUp, Users, Target, Brain, Bell, Calculator, Star, ArrowRight } from 'lucide-react'
import Link from 'next/link'

// Mock data for demonstration
const topPredictions = [
  { name: 'Mohamed Salah', team: 'LIV', position: 'MID', predictedPoints: 12.4, price: 13.0, confidence: 92 },
  { name: 'Erling Haaland', team: 'MCI', position: 'FWD', predictedPoints: 11.8, price: 14.2, confidence: 89 },
  { name: 'Bruno Fernandes', team: 'MUN', position: 'MID', predictedPoints: 9.6, price: 8.4, confidence: 85 },
  { name: 'Bukayo Saka', team: 'ARS', position: 'MID', predictedPoints: 8.9, price: 8.8, confidence: 82 },
]

const weeklyInsights = [
  { title: 'Double Gameweek Alert', description: 'Arsenal and Liverpool have 2 fixtures this week', type: 'opportunity' },
  { title: 'Injury Update', description: 'Kevin De Bruyne expected to return', type: 'info' },
  { title: 'Price Changes', description: 'Haaland likely to rise by 0.1m tonight', type: 'warning' },
]

export default function HomePage() {
  const [selectedTab, setSelectedTab] = useState('predictions')

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-gray-900">FPL Genie</h1>
              <Badge variant="secondary" className="bg-green-100 text-green-800">AI Powered</Badge>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-green-600 font-medium">Dashboard</Link>
              <Link href="/predictions" className="text-gray-600 hover:text-green-600">Predictions</Link>
              <Link href="/team-optimizer" className="text-gray-600 hover:text-green-600">Team Optimizer</Link>
              <Link href="/player-comparison" className="text-gray-600 hover:text-green-600">Compare Players</Link>
              <Link href="/insights" className="text-gray-600 hover:text-green-600">Insights</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Fantasy Premier League Analytics
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Make smarter FPL decisions with our advanced AI predictions, team optimization, and real-time insights. 
            Dominate your mini-leagues with data-driven strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              <Target className="mr-2 h-5 w-5" />
              Optimize My Team
            </Button>
            <Button size="lg" variant="outline">
              <TrendingUp className="mr-2 h-5 w-5" />
              View Predictions
            </Button>
          </div>
        </div>
      </section>

      {/* Main Dashboard */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
              <TabsTrigger value="predictions">Predictions</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
              <TabsTrigger value="team">My Team</TabsTrigger>
              <TabsTrigger value="transfers">Transfers</TabsTrigger>
              <TabsTrigger value="captain">Captain</TabsTrigger>
              <TabsTrigger value="value">Value Picks</TabsTrigger>
            </TabsList>

            <TabsContent value="predictions" className="mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Brain className="mr-2 h-5 w-5 text-green-600" />
                      AI Predictions - Gameweek 15
                    </CardTitle>
                    <CardDescription>
                      Top predicted performers based on our AI analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topPredictions.map((player, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                              <span className="text-green-600 font-bold">{index + 1}</span>
                            </div>
                            <div>
                              <h4 className="font-semibold">{player.name}</h4>
                              <p className="text-sm text-gray-600">{player.team} - {player.position}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline">{player.predictedPoints} pts</Badge>
                              <Badge variant="secondary">£{player.price}m</Badge>
                            </div>
                            <div className="flex items-center mt-1">
                              <Progress value={player.confidence} className="w-16 h-2 mr-2" />
                              <span className="text-xs text-gray-500">{player.confidence}%</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Bell className="mr-2 h-5 w-5 text-blue-600" />
                      Weekly Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {weeklyInsights.map((insight, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <h5 className="font-medium text-sm">{insight.title}</h5>
                          <p className="text-xs text-gray-600 mt-1">{insight.description}</p>
                          <Badge 
                            variant={insight.type === 'opportunity' ? 'default' : insight.type === 'warning' ? 'destructive' : 'secondary'}
                            className="mt-2 text-xs"
                          >
                            {insight.type}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="insights" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Form Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">Players in exceptional form over last 5 games</p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Salah (LIV)</span>
                        <Badge>Hot</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Palmer (CHE)</span>
                        <Badge>Hot</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Watkins (AVL)</span>
                        <Badge variant="secondary">Warm</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Fixture Difficulty</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">Easiest fixtures next 3 gameweeks</p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Brighton</span>
                        <Badge variant="outline" className="bg-green-50 text-green-700">Easy</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Brentford</span>
                        <Badge variant="outline" className="bg-green-50 text-green-700">Easy</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Crystal Palace</span>
                        <Badge variant="outline" className="bg-yellow-50 text-yellow-700">Medium</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Price Changes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">Expected price movements tonight</p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Haaland</span>
                        <Badge className="bg-green-100 text-green-800">+0.1</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Salah</span>
                        <Badge className="bg-green-100 text-green-800">+0.1</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Sterling</span>
                        <Badge className="bg-red-100 text-red-800">-0.1</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="team" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>My Team Analysis</CardTitle>
                  <CardDescription>AI evaluation of your current squad</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Connect Your FPL Team</h3>
                    <p className="text-gray-600 mb-4">Enter your FPL ID to get personalized AI recommendations</p>
                    <Button>
                      <ArrowRight className="mr-2 h-4 w-4" />
                      Connect Team
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="transfers" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Transfer Recommendations</CardTitle>
                  <CardDescription>AI-suggested transfers for maximum points</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg bg-green-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Recommended Transfer</h4>
                          <p className="text-sm text-gray-600">Sterling (CHE) → Palmer (CHE)</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-green-100 text-green-800">+2.4 pts/week</Badge>
                          <p className="text-xs text-gray-500 mt-1">Save £1.2m</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Alternative Option</h4>
                          <p className="text-sm text-gray-600">Rashford (MUN) → Saka (ARS)</p>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary">+1.8 pts/week</Badge>
                          <p className="text-xs text-gray-500 mt-1">Cost £0.5m</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="captain" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Star className="mr-2 h-5 w-5 text-yellow-500" />
                    Captain Recommendations
                  </CardTitle>
                  <CardDescription>AI-powered captain picks for Gameweek 15</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topPredictions.slice(0, 3).map((player, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            index === 0 ? 'bg-yellow-100 text-yellow-600' : 
                            index === 1 ? 'bg-gray-100 text-gray-600' : 
                            'bg-orange-100 text-orange-600'
                          }`}>
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="font-medium">{player.name}</h4>
                            <p className="text-sm text-gray-600">{player.team} vs Opponent</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline">{(player.predictedPoints * 2).toFixed(1)} pts</Badge>
                          <p className="text-xs text-gray-500 mt-1">{player.confidence}% confidence</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="value" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calculator className="mr-2 h-5 w-5 text-blue-600" />
                    Value Picks
                  </CardTitle>
                  <CardDescription>Best points per million players</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg bg-blue-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Ollie Watkins</h4>
                          <p className="text-sm text-gray-600">AVL - FWD - £9.0m</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-blue-100 text-blue-800">1.42 pts/£m</Badge>
                          <p className="text-xs text-gray-500 mt-1">12.8 avg pts</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Morgan Gibbs-White</h4>
                          <p className="text-sm text-gray-600">NFO - MID - £6.2m</p>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary">1.35 pts/£m</Badge>
                          <p className="text-xs text-gray-500 mt-1">8.4 avg pts</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Powerful AI Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Brain className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold mb-2">AI Predictions</h4>
              <p className="text-gray-600">Advanced machine learning models predict player performance with 85%+ accuracy</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Team Optimization</h4>
              <p className="text-gray-600">Automatically generate the optimal team within budget constraints</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Real-time Insights</h4>
              <p className="text-gray-600">Get instant notifications about injuries, price changes, and opportunities</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
