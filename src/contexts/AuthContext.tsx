import React, { createContext, useContext, useState, useEffect } from 'react'

interface User {
  userId: string
  username: string
  email: string
  subscriptionStatus: 'free' | 'pro'
  isArtist: boolean
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  updateSubscription: (status: 'free' | 'pro') => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('genrepulse_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = async (email: string, password: string) => {
    // Mock login - in real app, this would call an API
    const mockUser: User = {
      userId: '1',
      username: 'MusicLover',
      email,
      subscriptionStatus: 'free',
      isArtist: false
    }
    setUser(mockUser)
    localStorage.setItem('genrepulse_user', JSON.stringify(mockUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('genrepulse_user')
    localStorage.removeItem('genrepulse_preferences')
  }

  const updateSubscription = (status: 'free' | 'pro') => {
    if (user) {
      const updatedUser = { ...user, subscriptionStatus: status }
      setUser(updatedUser)
      localStorage.setItem('genrepulse_user', JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      logout,
      updateSubscription
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}