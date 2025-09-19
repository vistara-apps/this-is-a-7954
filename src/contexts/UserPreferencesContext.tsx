import React, { createContext, useContext, useState, useEffect } from 'react'

interface UserPreferences {
  favoriteGenres: string[]
  favoriteArtists: string[]
  trendAlerts: boolean
  earlyAccess: boolean
}

interface UserPreferencesContextType {
  preferences: UserPreferences
  updatePreferences: (newPreferences: Partial<UserPreferences>) => void
  addFavoriteGenre: (genre: string) => void
  addFavoriteArtist: (artist: string) => void
}

const UserPreferencesContext = createContext<UserPreferencesContextType | undefined>(undefined)

export const UserPreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useState<UserPreferences>({
    favoriteGenres: [],
    favoriteArtists: [],
    trendAlerts: true,
    earlyAccess: false
  })

  useEffect(() => {
    const savedPreferences = localStorage.getItem('genrepulse_preferences')
    if (savedPreferences) {
      setPreferences(JSON.parse(savedPreferences))
    }
  }, [])

  const updatePreferences = (newPreferences: Partial<UserPreferences>) => {
    const updated = { ...preferences, ...newPreferences }
    setPreferences(updated)
    localStorage.setItem('genrepulse_preferences', JSON.stringify(updated))
  }

  const addFavoriteGenre = (genre: string) => {
    if (!preferences.favoriteGenres.includes(genre)) {
      updatePreferences({
        favoriteGenres: [...preferences.favoriteGenres, genre]
      })
    }
  }

  const addFavoriteArtist = (artist: string) => {
    if (!preferences.favoriteArtists.includes(artist)) {
      updatePreferences({
        favoriteArtists: [...preferences.favoriteArtists, artist]
      })
    }
  }

  return (
    <UserPreferencesContext.Provider value={{
      preferences,
      updatePreferences,
      addFavoriteGenre,
      addFavoriteArtist
    }}>
      {children}
    </UserPreferencesContext.Provider>
  )
}

export const useUserPreferences = () => {
  const context = useContext(UserPreferencesContext)
  if (context === undefined) {
    throw new Error('useUserPreferences must be used within a UserPreferencesProvider')
  }
  return context
}