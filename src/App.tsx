import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { UserPreferencesProvider } from './contexts/UserPreferencesContext'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Discovery from './pages/Discovery'
import Analytics from './pages/Analytics'
import Trends from './pages/Trends'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Onboarding from './pages/Onboarding'

function App() {
  return (
    <AuthProvider>
      <UserPreferencesProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/*" element={
            <AppShell>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/discover" element={<Discovery />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/trends" element={<Trends />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </AppShell>
          } />
        </Routes>
      </UserPreferencesProvider>
    </AuthProvider>
  )
}

export default App