import React from 'react'
import { Play, Heart, Share2, ExternalLink, TrendingUp } from 'lucide-react'

interface Artist {
  name: string
  genre: string
  followers: string
  growth: string
  image: string
  description?: string
  tracks?: string[]
}

interface ArtistProfileCardProps {
  artist: Artist
  variant: 'compact' | 'detailed'
}

const ArtistProfileCard: React.FC<ArtistProfileCardProps> = ({ artist, variant }) => {
  if (variant === 'compact') {
    return (
      <div className="flex items-center space-x-3 p-3 bg-surface-elevated rounded-lg hover:bg-border/50 transition-colors">
        <img
          src={artist.image}
          alt={artist.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-text-primary truncate">{artist.name}</h3>
          <p className="text-text-secondary text-sm truncate">{artist.genre}</p>
        </div>
        <div className="text-right">
          <p className="text-text-primary font-medium">{artist.followers}</p>
          <p className="text-green-500 text-sm">{artist.growth}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 bg-surface-elevated rounded-lg">
      <div className="flex items-start space-x-4 mb-4">
        <img
          src={artist.image}
          alt={artist.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text-primary">{artist.name}</h3>
          <p className="text-text-secondary text-sm mb-1">{artist.genre}</p>
          <div className="flex items-center space-x-4 text-sm">
            <span className="text-text-primary">{artist.followers} followers</span>
            <span className="text-green-500 flex items-center space-x-1">
              <TrendingUp className="w-3 h-3" />
              <span>{artist.growth}</span>
            </span>
          </div>
        </div>
      </div>

      {artist.description && (
        <p className="text-text-secondary text-sm mb-4">{artist.description}</p>
      )}

      {artist.tracks && (
        <div className="mb-4">
          <h4 className="text-text-primary font-medium text-sm mb-2">Popular Tracks</h4>
          <div className="space-y-1">
            {artist.tracks.slice(0, 3).map((track, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm">
                <Play className="w-3 h-3 text-text-secondary" />
                <span className="text-text-secondary">{track}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex space-x-2">
          <button className="w-8 h-8 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors">
            <Play className="w-4 h-4 text-white ml-0.5" />
          </button>
          <button className="w-8 h-8 bg-surface border border-border rounded-full flex items-center justify-center hover:border-primary transition-colors">
            <Heart className="w-4 h-4 text-text-secondary" />
          </button>
          <button className="w-8 h-8 bg-surface border border-border rounded-full flex items-center justify-center hover:border-primary transition-colors">
            <Share2 className="w-4 h-4 text-text-secondary" />
          </button>
        </div>
        <button className="btn-primary text-sm px-3 py-1">
          Follow
        </button>
      </div>
    </div>
  )
}

export default ArtistProfileCard