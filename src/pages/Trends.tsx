import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { TrendingUp, Bell, Calendar, Users, Crown, AlertCircle } from 'lucide-react'
import TrendTag from '../components/TrendTag'
import AlertBanner from '../components/AlertBanner'

const Trends: React.FC = () => {
  const { user } = useAuth()
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All Trends' },
    { id: 'genres', label: 'Genres' },
    { id: 'artists', label: 'Artists' },
    { id: 'regions', label: 'Regional' },
    { id: 'playlists', label: 'Playlists' }
  ]

  const activeTrends = [
    {
      name: 'Dark Academia Revival',
      type: 'hot' as const,
      growth: '+234%',
      category: 'genre',
      description: 'Classical-inspired compositions gaining massive traction among Gen Z listeners',
      predictedPeak: '2-3 weeks',
      confidence: 'High',
      relatedArtists: ['Void Collective', 'Manuscript Society', 'Gothic Studies']
    },
    {
      name: 'Solar Punk Ambient',
      type: 'new' as const,
      growth: '+156%',
      category: 'genre',
      description: 'Eco-conscious electronic music blending nature sounds with optimistic beats',
      predictedPeak: '1-2 months',
      confidence: 'Medium',
      relatedArtists: ['Green Circuit', 'Eco Synthesis', 'Future Garden']
    },
    {
      name: 'Micro-Drill',
      type: 'niche' as const,
      growth: '+89%',
      category: 'genre',
      description: 'Ultra-minimalist drill with stripped-down production and whispered vocals',
      predictedPeak: '3-4 weeks',
      confidence: 'High',
      relatedArtists: ['Whisper Collective', 'Minimal Menace', 'Quiet Storm']
    },
    {
      name: 'Cottagecore Lofi',
      type: 'hot' as const,
      growth: '+178%',
      category: 'genre',
      description: 'Pastoral-themed lo-fi hip hop with acoustic elements and field recordings',
      predictedPeak: '1-2 weeks',
      confidence: 'Very High',
      relatedArtists: ['Meadow Beats', 'Rustic Rhythms', 'Cabin Collective']
    }
  ]

  const microIndustryAlerts = [
    {
      type: 'success' as const,
      title: 'Playlist Breakthrough',
      message: 'Your favorite artist "Luna Synthesis" just got added to Spotify\'s "Deep Electronic" playlist (2.3M followers)',
      time: '2 hours ago'
    },
    {
      type: 'info' as const,
      title: 'Regional Surge',
      message: 'Ambient Techno is experiencing 300% growth in Berlin underground scene',
      time: '5 hours ago'
    },
    {
      type: 'warning' as const,
      title: 'Trend Saturation Alert',
      message: 'Hyperpop Fusion showing signs of mainstream adoption - early adopter window closing',
      time: '1 day ago'
    }
  ]

  const predictiveInsights = [
    {
      trend: 'Neo-Classical Trap',
      currentStage: 'Underground',
      predictedBreakthrough: 'Q2 2024',
      confidence: 92,
      keyIndicators: ['Rising TikTok usage', 'Playlist additions', 'Spotify search volume']
    },
    {
      trend: 'Quantum Jazz',
      currentStage: 'Experimental',
      predictedBreakthrough: 'Q3 2024',
      confidence: 78,
      keyIndicators: ['Producer collaboration', 'YouTube engagement', 'Music blog mentions']
    },
    {
      trend: 'Cyberpunk Folk',
      currentStage: 'Emerging',
      predictedBreakthrough: 'Q1 2024',
      confidence: 85,
      keyIndicators: ['Streaming growth', 'Festival bookings', 'Radio play']
    }
  ]

  const isProUser = user?.subscriptionStatus === 'pro'

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">Trends</h1>
          <p className="text-text-secondary mt-1">
            Track emerging patterns and get early alerts
          </p>
        </div>
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <button className="flex items-center space-x-2 px-4 py-2 bg-surface border border-border rounded-lg text-text-secondary hover:text-text-primary hover:border-primary transition-colors">
            <Bell className="w-4 h-4" />
            <span>Alert Settings</span>
          </button>
          {!isProUser && (
            <button className="btn-accent flex items-center space-x-2">
              <Crown className="w-4 h-4" />
              <span>Upgrade</span>
            </button>
          )}
        </div>
      </div>

      {/* Micro-Industry Alerts */}
      <div className="space-y-3">
        {microIndustryAlerts.map((alert, index) => (
          <AlertBanner
            key={index}
            variant={alert.type}
            title={alert.title}
            message={alert.message}
            time={alert.time}
          />
        ))}
      </div>

      {/* Category Filters */}
      <div className="flex space-x-2 overflow-x-auto pb-2">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              selectedCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:text-text-primary hover:border-primary'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Active Trends */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Active Trends</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeTrends.map((trend, index) => (
            <div key={index} className="p-4 bg-surface-elevated rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <TrendTag variant={trend.type} />
                  <h3 className="font-semibold text-text-primary">{trend.name}</h3>
                </div>
                <span className="text-green-500 font-medium text-sm">{trend.growth}</span>
              </div>
              
              <p className="text-text-secondary text-sm mb-4">{trend.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-text-secondary text-xs uppercase tracking-wide">Predicted Peak</p>
                  <p className="text-text-primary font-medium">{trend.predictedPeak}</p>
                </div>
                <div>
                  <p className="text-text-secondary text-xs uppercase tracking-wide">Confidence</p>
                  <p className="text-text-primary font-medium">{trend.confidence}</p>
                </div>
              </div>
              
              <div className="mb-4">
                <p className="text-text-secondary text-xs uppercase tracking-wide mb-2">Related Artists</p>
                <div className="flex flex-wrap gap-2">
                  {trend.relatedArtists.map((artist, artistIndex) => (
                    <span key={artistIndex} className="px-2 py-1 bg-surface text-text-primary text-xs rounded">
                      {artist}
                    </span>
                  ))}
                </div>
              </div>
              
              <button className="w-full btn-primary text-sm py-2">
                Track This Trend
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Predictive Insights */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-primary">Predictive Insights</h2>
          {!isProUser && (
            <div className="flex items-center space-x-1 text-accent">
              <Crown className="w-4 h-4" />
              <span className="text-sm">Pro Feature</span>
            </div>
          )}
        </div>
        
        {isProUser ? (
          <div className="space-y-4">
            {predictiveInsights.map((insight, index) => (
              <div key={index} className="p-4 bg-surface-elevated rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-text-primary">{insight.trend}</h3>
                    <p className="text-text-secondary text-sm">Currently in {insight.currentStage} stage</p>
                  </div>
                  <div className="text-right">
                    <p className="text-text-primary font-medium">{insight.predictedBreakthrough}</p>
                    <p className="text-green-500 text-sm">{insight.confidence}% confidence</p>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-text-secondary">Breakthrough Probability</span>
                    <span className="text-text-primary">{insight.confidence}%</span>
                  </div>
                  <div className="w-full bg-border rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${insight.confidence}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <p className="text-text-secondary text-xs uppercase tracking-wide mb-2">Key Indicators</p>
                  <div className="flex flex-wrap gap-2">
                    {insight.keyIndicators.map((indicator, indicatorIndex) => (
                      <span key={indicatorIndex} className="px-2 py-1 bg-surface text-text-primary text-xs rounded">
                        {indicator}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Crown className="w-16 h-16 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">Unlock Predictive Analytics</h3>
            <p className="text-text-secondary mb-4">
              Get AI-powered predictions on which trends will break mainstream next
            </p>
            <button className="btn-accent">
              Upgrade to Pro - $7/month
            </button>
          </div>
        )}
      </div>

      {/* Trend Calendar */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text-primary">Trend Calendar</h2>
          <Calendar className="w-5 h-5 text-text-secondary" />
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-3 bg-surface-elevated rounded-lg">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-text-primary">Dark Academia Peak</h3>
              <p className="text-text-secondary text-sm">Expected mainstream breakthrough</p>
            </div>
            <div className="text-right">
              <p className="text-text-primary font-medium">Jan 15-22</p>
              <p className="text-text-secondary text-sm">2 weeks</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 p-3 bg-surface-elevated rounded-lg">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-text-primary">Solar Punk Growth</h3>
              <p className="text-text-secondary text-sm">Accelerated adoption phase begins</p>
            </div>
            <div className="text-right">
              <p className="text-text-primary font-medium">Feb 1-8</p>
              <p className="text-text-secondary text-sm">3 weeks</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 p-3 bg-surface-elevated rounded-lg">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-500" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-text-primary">Hyperpop Saturation</h3>
              <p className="text-text-secondary text-sm">Early adopter window closing</p>
            </div>
            <div className="text-right">
              <p className="text-text-primary font-medium">Jan 25-30</p>
              <p className="text-text-secondary text-sm">1 week</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Trends