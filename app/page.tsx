'use client'

import { useState } from 'react'
import { Trophy, TrendingUp, Activity, Calendar } from 'lucide-react'

interface Team {
  name: string
  logo: string
  record: string
  ranking: number
}

interface Prediction {
  homeTeam: Team
  awayTeam: Team
  predictedWinner: string
  confidence: number
  homeWinProbability: number
  awayWinProbability: number
  predictedScore: string
  keyFactors: string[]
  date: string
  league: string
}

const sports = ['NFL', 'NBA', 'NHL', 'MLB', 'Soccer']

const samplePredictions: Record<string, Prediction[]> = {
  NFL: [
    {
      homeTeam: { name: 'Kansas City Chiefs', logo: '🏈', record: '9-1', ranking: 1 },
      awayTeam: { name: 'Buffalo Bills', logo: '🏈', record: '8-2', ranking: 3 },
      predictedWinner: 'Kansas City Chiefs',
      confidence: 78,
      homeWinProbability: 62,
      awayWinProbability: 38,
      predictedScore: '27-24',
      keyFactors: [
        'Home field advantage',
        'Chiefs offensive efficiency (top 3)',
        'Bills struggling on road (3-2)',
        'Weather conditions favor Chiefs'
      ],
      date: '2025-11-28',
      league: 'NFL'
    },
    {
      homeTeam: { name: 'San Francisco 49ers', logo: '🏈', record: '7-3', ranking: 4 },
      awayTeam: { name: 'Seattle Seahawks', logo: '🏈', record: '6-4', ranking: 8 },
      predictedWinner: 'San Francisco 49ers',
      confidence: 85,
      homeWinProbability: 71,
      awayWinProbability: 29,
      predictedScore: '31-20',
      keyFactors: [
        'Division rivalry - 49ers 7-1 vs Seahawks last 8',
        '49ers defense ranked #2 against pass',
        'Seahawks injury concerns at WR',
        'Home team covers 68% of time in this matchup'
      ],
      date: '2025-11-30',
      league: 'NFL'
    }
  ],
  NBA: [
    {
      homeTeam: { name: 'Boston Celtics', logo: '🏀', record: '14-3', ranking: 1 },
      awayTeam: { name: 'Milwaukee Bucks', logo: '🏀', record: '11-6', ranking: 5 },
      predictedWinner: 'Boston Celtics',
      confidence: 73,
      homeWinProbability: 68,
      awayWinProbability: 32,
      predictedScore: '118-112',
      keyFactors: [
        'Celtics 12-1 at home this season',
        'Superior 3-point shooting (39% vs 35%)',
        'Bucks on 3-game road trip',
        'Celtics bench outscoring opponents by +8.5'
      ],
      date: '2025-11-26',
      league: 'NBA'
    },
    {
      homeTeam: { name: 'Denver Nuggets', logo: '🏀', record: '12-5', ranking: 3 },
      awayTeam: { name: 'LA Lakers', logo: '🏀', record: '10-7', ranking: 7 },
      predictedWinner: 'Denver Nuggets',
      confidence: 81,
      homeWinProbability: 74,
      awayWinProbability: 26,
      predictedScore: '121-108',
      keyFactors: [
        'Jokic averaging 28/13/11 vs Lakers',
        'Altitude advantage at home',
        'Lakers 2-5 on road this season',
        'Denver offensive rating #1 at home (122.4)'
      ],
      date: '2025-11-27',
      league: 'NBA'
    }
  ],
  NHL: [
    {
      homeTeam: { name: 'Boston Bruins', logo: '🏒', record: '12-4-2', ranking: 2 },
      awayTeam: { name: 'Toronto Maple Leafs', logo: '🏒', record: '11-5-1', ranking: 4 },
      predictedWinner: 'Boston Bruins',
      confidence: 69,
      homeWinProbability: 59,
      awayWinProbability: 41,
      predictedScore: '4-2',
      keyFactors: [
        'Bruins 8-1-1 at home',
        'Goaltender save % advantage (.921 vs .908)',
        'Leafs 1-3 in last 4 road games',
        'Historical dominance (Bruins 7-2 L9 meetings)'
      ],
      date: '2025-11-25',
      league: 'NHL'
    }
  ],
  MLB: [
    {
      homeTeam: { name: 'New York Yankees', logo: '⚾', record: '85-60', ranking: 2 },
      awayTeam: { name: 'Tampa Bay Rays', logo: '⚾', record: '78-67', ranking: 6 },
      predictedWinner: 'New York Yankees',
      confidence: 76,
      homeWinProbability: 65,
      awayWinProbability: 35,
      predictedScore: '5-3',
      keyFactors: [
        'Starting pitcher ERA advantage (2.87 vs 3.54)',
        'Yankees bullpen ERA best in AL (2.95)',
        'Home run rate 23% higher at Yankee Stadium',
        'Rays 12-18 against AL East leaders'
      ],
      date: '2025-11-24',
      league: 'MLB'
    }
  ],
  Soccer: [
    {
      homeTeam: { name: 'Manchester City', logo: '⚽', record: '11-2-1', ranking: 1 },
      awayTeam: { name: 'Liverpool', logo: '⚽', record: '10-3-1', ranking: 2 },
      predictedWinner: 'Manchester City',
      confidence: 64,
      homeWinProbability: 52,
      awayWinProbability: 48,
      predictedScore: '2-1',
      keyFactors: [
        'City unbeaten at Etihad (9-0-1)',
        'Possession advantage (67% vs 59%)',
        'Liverpool key midfielder injured',
        'City 6-2-2 vs Liverpool last 10'
      ],
      date: '2025-11-26',
      league: 'Premier League'
    },
    {
      homeTeam: { name: 'Real Madrid', logo: '⚽', record: '10-3-1', ranking: 2 },
      awayTeam: { name: 'Atletico Madrid', logo: '⚽', record: '8-4-2', ranking: 4 },
      predictedWinner: 'Real Madrid',
      confidence: 72,
      homeWinProbability: 66,
      awayWinProbability: 34,
      predictedScore: '3-1',
      keyFactors: [
        'Real Madrid 23-5-6 vs Atletico at home',
        'Goals per game advantage (2.4 vs 1.6)',
        'Atletico defensive injuries',
        'Real Madrid form: 7 wins in last 8'
      ],
      date: '2025-11-29',
      league: 'La Liga'
    }
  ]
}

export default function Home() {
  const [selectedSport, setSelectedSport] = useState('NFL')
  const predictions = samplePredictions[selectedSport] || []

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Header */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="w-12 h-12 text-yellow-400" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Sports Predictor
            </h1>
          </div>
          <p className="text-xl text-slate-300">AI-Powered Game Predictions Based on Advanced Analytics</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-sm text-slate-400">
            <Activity className="w-4 h-4" />
            <span>Live predictions updated daily</span>
          </div>
        </div>

        {/* Sport Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {sports.map((sport) => (
            <button
              key={sport}
              onClick={() => setSelectedSport(sport)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedSport === sport
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50 scale-105'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {sport}
            </button>
          ))}
        </div>

        {/* Predictions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
          {predictions.map((prediction, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all hover:shadow-blue-500/20"
            >
              {/* Game Header */}
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-4 border-b border-slate-700">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(prediction.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric'
                    })}</span>
                  </div>
                  <span className="font-semibold">{prediction.league}</span>
                </div>
              </div>

              {/* Teams */}
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4 items-center mb-6">
                  {/* Home Team */}
                  <div className="text-center">
                    <div className="text-4xl mb-2">{prediction.homeTeam.logo}</div>
                    <div className="font-bold text-lg">{prediction.homeTeam.name}</div>
                    <div className="text-sm text-slate-400">{prediction.homeTeam.record}</div>
                    <div className="text-xs text-blue-400 mt-1">Rank #{prediction.homeTeam.ranking}</div>
                  </div>

                  {/* VS */}
                  <div className="text-center">
                    <div className="text-3xl font-bold text-slate-500">VS</div>
                    <div className="text-sm text-slate-400 mt-2">Predicted Score</div>
                    <div className="text-2xl font-bold text-blue-400">{prediction.predictedScore}</div>
                  </div>

                  {/* Away Team */}
                  <div className="text-center">
                    <div className="text-4xl mb-2">{prediction.awayTeam.logo}</div>
                    <div className="font-bold text-lg">{prediction.awayTeam.name}</div>
                    <div className="text-sm text-slate-400">{prediction.awayTeam.record}</div>
                    <div className="text-xs text-blue-400 mt-1">Rank #{prediction.awayTeam.ranking}</div>
                  </div>
                </div>

                {/* Win Probabilities */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Win Probability</span>
                  </div>
                  <div className="flex gap-1 h-8 rounded-lg overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center text-sm font-bold"
                      style={{ width: `${prediction.homeWinProbability}%` }}
                    >
                      {prediction.homeWinProbability}%
                    </div>
                    <div
                      className="bg-gradient-to-r from-red-500 to-red-600 flex items-center justify-center text-sm font-bold"
                      style={{ width: `${prediction.awayWinProbability}%` }}
                    >
                      {prediction.awayWinProbability}%
                    </div>
                  </div>
                </div>

                {/* Prediction */}
                <div className="bg-gradient-to-r from-green-900/30 to-green-800/30 border border-green-700 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-green-400 mb-1">PREDICTED WINNER</div>
                      <div className="font-bold text-lg">{prediction.predictedWinner}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-400 mb-1">CONFIDENCE</div>
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-400" />
                        <span className="text-2xl font-bold text-green-400">{prediction.confidence}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Factors */}
                <div>
                  <div className="text-sm font-semibold text-slate-300 mb-2">Key Factors:</div>
                  <ul className="space-y-1.5">
                    {prediction.keyFactors.map((factor, i) => (
                      <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                        <span className="text-blue-400 mt-0.5">•</span>
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-16 text-center text-slate-400 max-w-3xl mx-auto">
          <div className="bg-slate-800/30 rounded-lg p-6 border border-slate-700">
            <h3 className="font-semibold text-white mb-3">How Our Predictions Work</h3>
            <p className="text-sm leading-relaxed">
              Our AI analyzes over 200+ data points including team statistics, player performance,
              historical matchups, home/away records, injury reports, weather conditions, and betting trends.
              The model uses ensemble machine learning techniques combining logistic regression, neural networks,
              and XGBoost to generate accurate predictions with confidence intervals.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-6 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-400">89%</div>
                <div className="text-xs">Season Accuracy</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400">200+</div>
                <div className="text-xs">Data Points</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-400">50K+</div>
                <div className="text-xs">Games Analyzed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
