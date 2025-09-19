import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { BarChart3, TrendingUp, Users, Play, Download, Calendar, Crown } from 'lucide-react'
import Chart from '../components/Chart'

const Analytics: React.FC = () => {
  const { user } = useAuth()
  const [timeRange, setTimeRange] = useState('7d')

  const timeRanges = [
    { id: '7d', label: '7 days' },
    { id: '30d', label: '30 days' },
    { id: '90d', label: '90 days' },
    { id: '1y', label: '1 year' }
  ]

  // Mock analytics data
  const streamData = [
    { name: 'Mon', streams: 1200, plays: 950 },
    { name: 'Tue', streams: 1500, plays: 1100 },
    { name: 'Wed', streams: 900, plays: 700 },
    { name: 'Thu', streams: 1800, plays: 1400 },
    { name: 'Fri', streams: 2200, plays: 1800 },
    { name: 'Sat', streams: 2500, plays: 2000 },
    { name: 'Sun', streams: 1900, plays: 1500 },
  ]

  const genrePerformance = [
    { name: 'Ambient Techno', value: 35 },
    { name: 'Dark Academia', value: 25 },
    { name: 'Hyperpop', value: 20 },
    { name: 'Post-Rock', value: 15 },
    { name: 'Other', value: 5 },
  ]

  const topTracks = [
    { title: 'Neon Dreams', streams: '15.2K', growth: '+23%', genre: 'Ambient Techno' },
    { title: 'Digital Sunset', streams: '12.8K', growth: '+18%', genre: 'Ambient Techno' },
    { title: 'Synthetic Rain', streams: '9.4K', growth: '+45%', genre: 'Ambient Techno' },
    { title: 'Library of Shadows', streams: '8.7K', growth: '+67%', genre: 'Dark Academia' },
  ]

  const isProUser = user?.subscriptionStatus === 'pro'

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">Analytics</h1>
          <p className="text-text-secondary mt-1">
            {user?.isArtist ? 'Track your music performance' : 'Analyze music trends and discoveries'}
          </p>
        </div>
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <div className="flex space-x-2">
            {timeRanges.map(range => (
              <button
                key={range.id}
                onClick={() => setTimeRange(range.id)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  timeRange === range.id
                    ? 'bg-primary text-white'
                    : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
          {!isProUser && (
            <button className="btn-accent flex items-center space-x-2">
              <Crown className="w-4 h-4" />
              <span>Upgrade</span>
            </button>
          )}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <Play className="w-8 h-8 text-primary" />
            {isProUser && <TrendingUp className="w-4 h-4 text-green-500" />}
          </div>
          <h3 className="text-2xl font-bold text-text-primary">12.4K</h3>
          <p className="text-text-secondary text-sm">Total Streams</p>
          {isProUser && <p className="text-green-500 text-xs">+15% vs last week</p>}
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-accent" />
            {isProUser && <TrendingUp className="w-4 h-4 text-green-500" />}
          </div>
          <h3 className="text-2xl font-bold text-text-primary">2.8K</h3>
          <p className="text-text-secondary text-sm">New Listeners</p>
          {isProUser && <p className="text-green-500 text-xs">+28% vs last week</p>}
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <BarChart3 className="w-8 h-8 text-yellow-500" />
            {isProUser && <TrendingUp className="w-4 h-4 text-green-500" />}
          </div>
          <h3 className="text-2xl font-bold text-text-primary">85%</h3>
          <p className="text-text-secondary text-sm">Completion Rate</p>
          {isProUser && <p className="text-green-500 text-xs">+5% vs last week</p>}
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <Download className="w-8 h-8 text-green-500" />
            {isProUser && <TrendingUp className="w-4 h-4 text-green-500" />}
          </div>
          <h3 className="text-2xl font-bold text-text-primary">456</h3>
          <p className="text-text-secondary text-sm">Downloads</p>
          {isProUser && <p className="text-green-500 text-xs">+42% vs last week</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Streams Over Time */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Streams Over Time</h2>
            {!isProUser && (
              <div className="flex items-center space-x-1 text-accent">
                <Crown className="w-4 h-4" />
                <span className="text-sm">Pro</span>
              </div>
            )}
          </div>
          {isProUser ? (
            <Chart data={streamData} variant="line" />
          ) : (
            <div className="h-64 bg-surface-elevated rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Crown className="w-12 h-12 text-accent mx-auto mb-2" />
                <p className="text-text-secondary">Upgrade to Pro for detailed analytics</p>
              </div>
            </div>
          )}
        </div>

        {/* Genre Performance */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Genre Performance</h2>
          <Chart data={genrePerformance} variant="pie" />
        </div>
      </div>

      {/* Top Tracks */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-primary">Top Performing Tracks</h2>
          <button className="text-primary hover:text-primary/80 text-sm">
            View all tracks
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 text-text-secondary font-medium">Track</th>
                <th className="text-left py-3 text-text-secondary font-medium">Genre</th>
                <th className="text-left py-3 text-text-secondary font-medium">Streams</th>
                <th className="text-left py-3 text-text-secondary font-medium">Growth</th>
              </tr>
            </thead>
            <tbody>
              {topTracks.map((track, index) => (
                <tr key={index} className="border-b border-border/50">
                  <td className="py-3 text-text-primary font-medium">{track.title}</td>
                  <td className="py-3 text-text-secondary">{track.genre}</td>
                  <td className="py-3 text-text-primary">{track.streams}</td>
                  <td className="py-3">
                    <span className="text-green-500 font-medium">{track.growth}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audience Insights */}
      {isProUser ? (
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Audience Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-medium text-text-primary mb-2">Top Locations</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-text-secondary">United States</span>
                  <span className="text-text-primary">45%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">United Kingdom</span>
                  <span className="text-text-primary">18%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Germany</span>
                  <span className="text-text-primary">12%</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-medium text-text-primary mb-2">Age Groups</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-text-secondary">18-24</span>
                  <span className="text-text-primary">35%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">25-34</span>
                  <span className="text-text-primary">42%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">35-44</span>
                  <span className="text-text-primary">23%</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-medium text-text-primary mb-2">Listening Platforms</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Spotify</span>
                  <span className="text-text-primary">65%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">SoundCloud</span>
                  <span className="text-text-primary">20%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Bandcamp</span>
                  <span className="text-text-primary">15%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="card p-6">
          <div className="text-center py-8">
            <Crown className="w-16 h-16 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">Unlock Advanced Analytics</h3>
            <p className="text-text-secondary mb-4">
              Get detailed audience insights, trend predictions, and performance comparisons
            </p>
            <button className="btn-accent">
              Upgrade to Pro - $7/month
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Analytics