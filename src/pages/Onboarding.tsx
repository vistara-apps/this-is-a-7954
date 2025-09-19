import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserPreferences } from '../contexts/UserPreferencesContext'
import { useAuth } from '../contexts/AuthContext'
import { ChevronRight, Check } from 'lucide-react'

const Onboarding: React.FC = () => {
  const [step, setStep] = useState(1)
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [selectedArtists, setSelectedArtists] = useState<string[]>([])
  const { updatePreferences } = useUserPreferences()
  const { user } = useAuth()
  const navigate = useNavigate()

  const genres = [
    'Ambient Techno', 'Dark Academia', 'Vaporwave', 'Lo-fi Hip Hop',
    'Synthwave', 'Phonk', 'Drill', 'Hyperpop', 'Shoegaze', 'Math Rock',
    'Post-Rock', 'Dungeon Synth', 'Witch House', 'Future Garage',
    'Breakcore', 'Liquid DnB'
  ]

  const artists = [
    'Burial', 'Aphex Twin', 'Boards of Canada', 'Four Tet',
    'Flume', 'ODESZA', 'Porter Robinson', 'Madeon',
    'Tame Impala', 'Mac DeMarco', 'FKA twigs', 'James Blake',
    'Bon Iver', 'Panda Bear', 'Animal Collective', 'Grimes'
  ]

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    )
  }

  const toggleArtist = (artist: string) => {
    setSelectedArtists(prev => 
      prev.includes(artist) 
        ? prev.filter(a => a !== artist)
        : [...prev, artist]
    )
  }

  const handleNext = () => {
    if (step === 1) {
      setStep(2)
    } else {
      // Save preferences and navigate to dashboard
      updatePreferences({
        favoriteGenres: selectedGenres,
        favoriteArtists: selectedArtists,
        trendAlerts: true,
        earlyAccess: false
      })
      navigate('/')
    }
  }

  const handleSkip = () => {
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-bg px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gradient mb-2">
            Let's personalize your experience
          </h1>
          <p className="text-text-secondary">
            Help us discover music that matches your unique taste
          </p>
          <div className="flex justify-center mt-4">
            <div className="flex space-x-2">
              <div className={`w-2 h-2 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-border'}`} />
              <div className={`w-2 h-2 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-border'}`} />
            </div>
          </div>
        </div>

        {step === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-semibold mb-4">What genres interest you?</h2>
            <p className="text-text-secondary mb-6">
              Select the micro-genres and styles that catch your attention
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {genres.map(genre => (
                <button
                  key={genre}
                  onClick={() => toggleGenre(genre)}
                  className={`p-3 rounded-lg border transition-all text-sm ${
                    selectedGenres.includes(genre)
                      ? 'bg-primary border-primary text-white'
                      : 'bg-surface border-border text-text-primary hover:border-primary hover:bg-surface-elevated'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{genre}</span>
                    {selectedGenres.includes(genre) && (
                      <Check className="w-4 h-4" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-fade-in">
            <h2 className="text-xl font-semibold mb-4">Who are your favorite artists?</h2>
            <p className="text-text-secondary mb-6">
              Select artists whose style resonates with you
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {artists.map(artist => (
                <button
                  key={artist}
                  onClick={() => toggleArtist(artist)}
                  className={`p-3 rounded-lg border transition-all text-sm ${
                    selectedArtists.includes(artist)
                      ? 'bg-primary border-primary text-white'
                      : 'bg-surface border-border text-text-primary hover:border-primary hover:bg-surface-elevated'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{artist}</span>
                    {selectedArtists.includes(artist) && (
                      <Check className="w-4 h-4" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between">
          <button
            onClick={handleSkip}
            className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            Skip for now
          </button>
          <button
            onClick={handleNext}
            className="btn-primary flex items-center space-x-2"
            disabled={step === 1 ? selectedGenres.length === 0 : selectedArtists.length === 0}
          >
            <span>{step === 2 ? 'Complete Setup' : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Onboarding