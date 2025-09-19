import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useUserPreferences } from '../contexts/UserPreferencesContext'
import { TrendingUp, Users, Clock, Star, Crown, ArrowRight } from 'lucide-react'
import TrendTag from '../components/TrendTag'
import ArtistProfileCard from '../components/ArtistProfileCard'
import Chart from '../components/Chart'

const Dashboard: React.FC = () => {
  const { user } = useAuth()
  const { preferences } = useUserPreferences()

  // Mock data for demo
  const trendingGenres = [
    { name: 'Ambient Techno', growth: '+127%', type: 'hot' as const },
    { name: 'Dark Academia', growth: '+89%', type: 'new' as const },
    { name: 'Hyperpop Fusion', growth: '+156%', type: 'niche' as const },
  ]

  const emergingArtists = [
    {
      name: 'Luna Synthesis',
      genre: 'Ambient Techno',
      followers: '2.3K',
      growth: '+89%',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Void Collective',
      genre: 'Dark Academia',
      followers: '1.8K',
      growth: '+127%',
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Pixel Dreams',
      genre: 'Hyperpop Fusion',
      followers: '3.1K',
      growth: '+234%',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=face'
    }
  ]

  const chartData = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Apr', value: 800 },
    { name: 'May', value: 500 },
    { name: 'Jun', value: 900 },
  ]

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
            Welcome back, {user?.username}
          </h1>
          <p className="text-text-secondary mt-1">
            Discover what's emerging in your favorite genres
          </p>
        </div>
        {user?.subscriptionStatus === 'free' && (
          <div className="mt-4 sm:mt-0">
            <button className="btn-accent flex items-center space-x-2">
              <Crown className="w-4 h-4" />
              <span>Upgrade to Pro</span>
            </button>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Trending Genres</p>
              <p className="text-text-primary font-semibold">12</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">New Artists</p>
              <p className="text-text-primary font-semibold">28</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Early Discoveries</p>
              <p className="text-text-primary font-semibold">5</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Predictions</p>
              <p className="text-text-primary font-semibold">3</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trending Genres */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Trending in Your Genres</h2>
            <button className="text-primary hover:text-primary/80 text-sm flex items-center space-x-1">
              <span>View all</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {trendingGenres.map((genre, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-surface-elevated rounded-lg">
                <div className="flex items-center space-x-3">
                  <TrendTag variant={genre.type} />
                  <span className="font-medium text-text-primary">{genre.name}</span>
                </div>
                <span className="text-green-500 font-medium">{genre.growth}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Emerging Artists */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Emerging Artists</h2>
            <button className="text-primary hover:text-primary/80 text-sm flex items-center space-x-1">
              <span>Discover more</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {emergingArtists.map((artist, index) => (
              <ArtistProfileCard key={index} artist={artist} variant="compact" />
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Genre Discovery Trends</h2>
        <Chart data={chartData} variant="line" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <button className="card p-6 text-left hover:bg-surface-elevated transition-colors">
          <TrendingUp className="w-8 h-8 text-primary mb-3" />
          <h3 className="font-semibold text-text-primary mb-1">Explore Trends</h3>
          <p className="text-text-secondary text-sm">Deep dive into emerging patterns</p>
        </button>
        
        <button className="card p-6 text-left hover:bg-surface-elevated transition-colors">
          <Users className="w-8 h-8 text-accent mb-3" />
          <h3 className="font-semibold text-text-primary mb-1">Find Artists</h3>
          <p className="text-text-secondary text-sm">Discover your next favorite musician</p>
        </button>
        
        <button className="card p-6 text-left hover:bg-surface-elevated transition-colors">
          <Star className="w-8 h-8 text-yellow-500 mb-3" />
          <h3 className="font-semibold text-text-primary mb-1">Get Predictions</h3>
          <p className="text-text-secondary text-sm">See what's going to be big next</p>
        </button>
      </div>
    </div>
  )
}

export default Dashboard