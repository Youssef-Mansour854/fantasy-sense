'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Brain, TrendingUp, AlertTriangle, Target, Calendar, DollarSign, Users, Zap } from 'lucide-react'
import Link from 'next/link'

// Mock insights data
const weeklyInsights = [
  {
    title: 'Double Gameweek Alert',
    description: 'Arsenal and Liverpool have favorable double fixtures in GW16',
    type: 'opportunity',
    impact: 'high',
    players: ['Salah', 'Saka', 'Gabriel']
  },
  {
    title: 'Injury Concerns',
    description: 'Kevin De Bruyne expected to miss next 2-3 gameweeks',
    type: 'warning',
    impact: 'medium',
    players: ['De Bruyne']
  },
  {
    title: 'Form Alert',
    description: 'Cole Palmer has scored in 4 consecutive games',
    type: 'hot',
    impact: 'high',
    players: ['Palmer']
  }
]

const fixtureAnalysis = [
  { team: 'Brighton', difficulty: 2.1, color: 'green', fixtures: ['vs EVE (H)', 'vs BUR (A)', 'vs SHU (H)'] },
  { team: 'Brentford', difficulty: 2.3, color: 'green', fixtures: ['vs WOL (H)', 'vs AVL (A)', 'vs NEW (H)'] },
  { team: 'Crystal Palace', difficulty: 2.8, color: 'yellow', fixtures: ['vs MUN (A)', 'vs ARS (H)', 'vs LIV (A)'] },
  { team: 'Manchester City', difficulty: 3.2, color: 'orange', fixtures: ['vs ARS (A)', 'vs LIV (H)', 'vs CHE (A)'] },
  { team: 'Tottenham', difficulty: 3.8, color: 'red', fixtures: ['vs MCI (H)', 'vs ARS (A)', 'vs LIV (H)'] }
]

const priceChanges = [
  { name: 'Haaland', team: 'MCI', change: '+0.1', probability: 95, type: 'rise' },
  { name: 'Salah', team: 'LIV', change: '+0.1', probability: 88, type: 'rise' },
  { name: 'Palmer', team: 'CHE', change: '+0.1', probability: 82, type: 'rise' },
  { name: 'Sterling', team: 'CHE', change: '-0.1', probability: 76, type: 'fall' },
  { name: 'Rashford', team: 'MUN', change: '-0.1', probability: 71, type: 'fall' }
]

const formPlayers = [
  { name: 'Cole Palmer', team: 'CHE', form: 9.2, trend: 'up', games: 5 },
  { name: 'Mohamed Salah', team: 'LIV', form: 8.8, trend: 'up', games: 5 },
  { name: 'Ollie Watkins', team: 'AVL', form: 8.1, trend: 'up', games: 5 },
  { name: 'Bruno Fernandes', team: 'MUN', form: 7.9, trend: 'stable', games: 5 },
  { name: 'Bukayo Saka', team: 'ARS', form: 7.6, trend: 'down', games: 5 }
]

export default function InsightsPage() {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return <Target className="h-4 w-4" />
      case 'warning': return <AlertTriangle className="h-4 w-4" />
      case 'hot': return <Zap className="h-4 w-4" />
      default: return <TrendingUp className="h-4 w-4" />
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'opportunity': return 'bg-green-100 text-green-800 border-green-200'
      case 'warning': return 'bg-red-100 text-red-800 border-red-200'
      case 'hot': return 'bg-orange-100 text-orange-800 border-orange-200'
      default: return 'bg-blue-100 text-blue-800 border-blue-200'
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
              <Link href="/team-optimizer" className="text-gray-600 hover:text-green-600">Team Optimizer</Link>
              <Link href="/player-comparison" className="text-gray-600 hover:text-green-600">Compare Players</Link>
              <Link href="/insights" className="text-green-600 font-medium">Insights</Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Insights & Analytics</h1>
          <p className="text-gray-600">Real-time insights and analysis to give you the competitive edge</p>
        </div>

        <Tabs defaultValue="weekly" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="weekly">Weekly Insights</TabsTrigger>
            <TabsTrigger value="fixtures">Fixtures</TabsTrigger>
            <TabsTrigger value="form">Form Analysis</TabsTrigger>
            <TabsTrigger value="prices">Price Changes</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
          </TabsList>

          <TabsContent value="weekly" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Brain className="mr-2 h-5 w-5 text-purple-600" />
                      Key Insights This Week
                    </CardTitle>
                    <CardDescription>
                      AI-powered insights for Gameweek 15
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {weeklyInsights.map((insight, index) => (
                        <div key={index} className={`p-4 rounded-lg border ${getInsightColor(insight.type)}`}>
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-3">
                              {getInsightIcon(insight.type)}
                              <div>
                                <h4 className="font-semibold">{insight.title}</h4>
                                <p className="text-sm mt-1">{insight.description}</p>
                                <div className="flex items-center space-x-2 mt-2">
                                  <Badge variant="outline" className="text-xs">
                                    {insight.impact} impact
                                  </Badge>
                                  <div className="flex space-x-1">
                                    {insight.players.map((player, idx) => (
                                      <Badge key={idx} variant="secondary" className="text-xs">
                                        {player}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="mr-2 h-5 w-5 text-blue-600" />
                      Upcoming Deadlines
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                        <h4 className="font-medium text-red-800">GW15 Deadline</h4>
                        <p className="text-sm text-red-600">Tomorrow, 11:30 AM</p>
                        <Badge className="mt-2 bg-red-100 text-red-800">Urgent</Badge>
                      </div>
                      <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                        <h4 className="font-medium text-yellow-800">Price Changes</h4>
                        <p className="text-sm text-yellow-600">Tonight, 1:30 AM</p>
                        <Badge className="mt-2 bg-yellow-100 text-yellow-800">Tonight</Badge>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 className="font-medium text-blue-800">Team News</h4>
                        <p className="text-sm text-blue-600">Friday, 2:00 PM</p>
                        <Badge className="mt-2 bg-blue-100 text-blue-800">Upcoming</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="fixtures" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="mr-2 h-5 w-5 text-green-600" />
                  Fixture Difficulty Analysis
                </CardTitle>
                <CardDescription>
                  Next 3 gameweeks difficulty rating (1 = easiest, 5 = hardest)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {fixtureAnalysis.map((team, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                          <span className="font-bold text-sm">{team.team.slice(0, 3).toUpperCase()}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{team.team}</h4>
                          <div className="flex space-x-1 mt-1">
                            {team.fixtures.map((fixture, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {fixture}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <Progress 
                            value={team.difficulty * 20} 
                            className="w-20 h-2"
                          />
                          <span className="text-sm font-medium">{team.difficulty}</span>
                        </div>
                        <Badge 
                          className={`mt-1 text-xs ${
                            team.color === 'green' ? 'bg-green-100 text-green-800' :
                            team.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                            team.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                            'bg-red-100 text-red-800'
                          }`}
                        >
                          {team.difficulty <= 2.5 ? 'Easy' : team.difficulty <= 3.5 ? 'Medium' : 'Hard'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="form" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5 text-orange-600" />
                  Form Analysis
                </CardTitle>
                <CardDescription>
                  Players in the best form over the last 5 gameweeks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {formPlayers.map((player, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                          <span className="text-gray-600 font-bold text-sm">{index + 1}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{player.name}</h4>
                          <p className="text-sm text-gray-600">{player.team} - Last {player.games} games</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-green-600">{player.form}</span>
                          <Badge 
                            className={`text-xs ${
                              player.trend === 'up' ? 'bg-green-100 text-green-800' :
                              player.trend === 'down' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {player.trend === 'up' ? '↗' : player.trend === 'down' ? '↘' : '→'} {player.trend}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="prices" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="mr-2 h-5 w-5 text-yellow-600" />
                  Expected Price Changes
                </CardTitle>
                <CardDescription>
                  Players likely to change price tonight based on ownership trends
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {priceChanges.map((player, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          player.type === 'rise' ? 'bg-green-100' : 'bg-red-100'
                        }`}>
                          <span className={`font-bold text-sm ${
                            player.type === 'rise' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {player.type === 'rise' ? '↗' : '↘'}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{player.name}</h4>
                          <p className="text-sm text-gray-600">{player.team}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <Badge 
                            className={`${
                              player.type === 'rise' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {player.change}
                          </Badge>
                          <div className="flex items-center space-x-1">
                            <Progress value={player.probability} className="w-16 h-2" />
                            <span className="text-xs text-gray-500">{player.probability}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Ownership Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Haaland</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={65} className="w-16 h-2" />
                        <span className="text-xs">65%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Salah</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={58} className="w-16 h-2" />
                        <span className="text-xs">58%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Palmer</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={42} className="w-16 h-2" />
                        <span className="text-xs">42%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Captain Picks</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Haaland</span>
                      <Badge className="bg-yellow-100 text-yellow-800">45%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Salah</span>
                      <Badge className="bg-yellow-100 text-yellow-800">32%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Palmer</span>
                      <Badge className="bg-yellow-100 text-yellow-800">12%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Transfer Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-sm">
                      <span className="text-green-600">Most Bought:</span>
                      <p className="font-medium">Palmer, Watkins, Saka</p>
                    </div>
                    <div className="text-sm">
                      <span className="text-red-600">Most Sold:</span>
                      <p className="font-medium">Sterling, Rashford, Grealish</p>
                    </div>
                    <div className="text-sm">
                      <span className="text-blue-600">Net Transfers:</span>
                      <p className="font-medium">Palmer +180k</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
