import React, { useState } from 'react'
import { Search, Filter, Play, Heart, Share2, ExternalLink } from 'lucide-react'
import ArtistProfileCard from '../components/ArtistProfileCard'
import TrendTag from '../components/TrendTag'

const Discovery: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'artists', label: 'Artists' },
    { id: 'genres', label: 'Genres' },
    { id: 'tracks', label: 'Tracks' }
  ]

  const emergingArtists = [
    {
      name: 'Luna Synthesis',
      genre: 'Ambient Techno',
      followers: '2.3K',
      growth: '+89%',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop&crop=face',
      description: 'Blending ethereal soundscapes with driving electronic beats',
      tracks: ['Neon Dreams', 'Digital Sunset', 'Synthetic Rain']
    },
    {
      name: 'Void Collective',
      genre: 'Dark Academia',
      followers: '1.8K',
      growth: '+127%',
      image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=100&h=100&fit=crop&crop=face',
      description: 'Cinematic compositions inspired by gothic literature',
      tracks: ['Library of Shadows', 'Autumn Manuscripts', 'Candlelit Studies']
    },
    {
      name: 'Pixel Dreams',
      genre: 'Hyperpop Fusion',
      followers: '3.1K',
      growth: '+234%',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=face',
      description: 'Glitchy vocals meet experimental production',
      tracks: ['Digital Breakdown', 'Neon Heartbreak', 'Cyber Love']
    },
    {
      name: 'Echo Chamber',
      genre: 'Post-Rock Revival',
      followers: '4.2K',
      growth: '+156%',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
      description: 'Instrumental storytelling through layered guitars',
      tracks: ['Mountain Echoes', 'Urban Decay', 'Silent Conversations']
    }
  ]

  const hyeNicheGenres = [
    { name: 'Bedroom Jazz', trend: 'hot' as const, artists: 23, growth: '+89%' },
    { name: 'Solar Punk', trend: 'new' as const, artists: 12, growth: '+145%' },
    { name: 'Cottagecore Folk', trend: 'niche' as const, artists: 34, growth: '+67%' },
    { name: 'Neo-Soul Trap', trend: 'hot' as const, artists: 18, growth: '+203%' },
  ]

  const featuredTracks = [
    {
      title: 'Neon Dreams',
      artist: 'Luna Synthesis',
      genre: 'Ambient Techno',
      duration: '4:23',
      streams: '12.3K'
    },
    {
      title: 'Library of Shadows',
      artist: 'Void Collective',
      genre: 'Dark Academia',
      duration: '5:45',
      streams: '8.7K'
    },
    {
      title: 'Digital Breakdown',
      artist: 'Pixel Dreams',
      genre: 'Hyperpop Fusion',
      duration: '3:12',
      streams: '15.6K'
    }
  ]

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">Discover</h1>
        <p className="text-text-secondary mt-1">
          Uncover emerging artists and hyper-niche genres
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search artists, genres, or tracks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div className="flex space-x-2">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedFilter === filter.id
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border text-text-secondary hover:text-text-primary hover:border-primary'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Hyper-Niche Genres */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Hyper-Niche Genres</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hyeNicheGenres.map((genre, index) => (
            <div key={index} className="p-4 bg-surface-elevated rounded-lg hover:bg-border/50 transition-colors cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <TrendTag variant={genre.trend} />
                <span className="text-xs text-text-secondary">{genre.artists} artists</span>
              </div>
              <h3 className="font-semibold text-text-primary mb-1">{genre.name}</h3>
              <p className="text-green-500 text-sm font-medium">{genre.growth}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Emerging Artists */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Emerging Artists</h2>
          <div className="space-y-4">
            {emergingArtists.map((artist, index) => (
              <ArtistProfileCard key={index} artist={artist} variant="detailed" />
            ))}
          </div>
        </div>

        {/* Featured Tracks */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Featured Tracks</h2>
          <div className="space-y-4">
            {featuredTracks.map((track, index) => (
              <div key={index} className="flex items-center space-x-4 p-3 bg-surface-elevated rounded-lg hover:bg-border/50 transition-colors">
                <button className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors">
                  <Play className="w-4 h-4 text-white ml-1" />
                </button>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-text-primary truncate">{track.title}</h3>
                  <p className="text-text-secondary text-sm truncate">{track.artist} • {track.genre}</p>
                </div>
                <div className="hidden sm:block text-text-secondary text-sm">
                  {track.duration}
                </div>
                <div className="hidden sm:block text-text-secondary text-sm">
                  {track.streams}
                </div>
                <div className="flex space-x-2">
                  <button className="text-text-secondary hover:text-primary transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                  <button className="text-text-secondary hover:text-primary transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button className="text-text-secondary hover:text-primary transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendation Engine */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Recommended for You</h2>
        <p className="text-text-secondary mb-6">
          Based on your preferences for Ambient Techno, Dark Academia, and similar genres
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {emergingArtists.slice(0, 3).map((artist, index) => (
            <div key={index} className="p-4 bg-surface-elevated rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-medium text-text-primary">{artist.name}</h3>
                  <p className="text-text-secondary text-sm">{artist.genre}</p>
                </div>
              </div>
              <p className="text-text-secondary text-sm mb-3">{artist.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-green-500 text-sm font-medium">{artist.growth}</span>
                <button className="btn-primary text-sm px-3 py-1">
                  Follow
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Discovery