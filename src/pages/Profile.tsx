import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useUserPreferences } from '../contexts/UserPreferencesContext'
import { User, Settings, Crown, Bell, Music, Heart, Share2, Edit3 } from 'lucide-react'

const Profile: React.FC = () => {
  const { user, updateSubscription, logout } = useAuth()
  const { preferences, updatePreferences } = useUserPreferences()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
  })

  const handleSave = () => {
    // In a real app, this would update the user profile
    setIsEditing(false)
  }

  const handleUpgrade = () => {
    updateSubscription('pro')
  }

  const handleDowngrade = () => {
    updateSubscription('free')
  }

  const recentActivity = [
    { action: 'Discovered', item: 'Luna Synthesis', type: 'artist', time: '2 hours ago' },
    { action: 'Added to favorites', item: 'Ambient Techno', type: 'genre', time: '1 day ago' },
    { action: 'Shared', item: 'Neon Dreams', type: 'track', time: '2 days ago' },
    { action: 'Followed', item: 'Void Collective', type: 'artist', time: '3 days ago' },
  ]

  const favoriteGenres = preferences.favoriteGenres
  const favoriteArtists = preferences.favoriteArtists

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">Profile</h1>
          <p className="text-text-secondary mt-1">
            Manage your account and preferences
          </p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="mt-4 sm:mt-0 flex items-center space-x-2 px-4 py-2 bg-surface border border-border rounded-lg text-text-secondary hover:text-text-primary hover:border-primary transition-colors"
        >
          <Edit3 className="w-4 h-4" />
          <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Username
                      </label>
                      <input
                        type="text"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      />
                    </div>
                    <button onClick={handleSave} className="btn-primary">
                      Save Changes
                    </button>
                  </div>
                ) : (
                  <div>
                    <h2 className="text-xl font-semibold text-text-primary">{user?.username}</h2>
                    <p className="text-text-secondary">{user?.email}</p>
                    <div className="flex items-center space-x-2 mt-2">
                      {user?.subscriptionStatus === 'pro' && (
                        <div className="flex items-center space-x-1 text-accent">
                          <Crown className="w-4 h-4" />
                          <span className="text-sm font-medium">Pro Member</span>
                        </div>
                      )}
                      {user?.isArtist && (
                        <div className="flex items-center space-x-1 text-primary">
                          <Music className="w-4 h-4" />
                          <span className="text-sm font-medium">Artist</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <p className="text-2xl font-bold text-text-primary">28</p>
                <p className="text-text-secondary text-sm">Discoveries</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-text-primary">12</p>
                <p className="text-text-secondary text-sm">Followed Artists</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-text-primary">5</p>
                <p className="text-text-secondary text-sm">Early Predictions</p>
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Music Preferences</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-text-primary mb-2">Favorite Genres</h4>
                <div className="flex flex-wrap gap-2">
                  {favoriteGenres.map((genre, index) => (
                    <span key={index} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">
                      {genre}
                    </span>
                  ))}
                  <button className="px-3 py-1 border border-border rounded-full text-text-secondary hover:text-text-primary hover:border-primary text-sm transition-colors">
                    + Add Genre
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-text-primary mb-2">Favorite Artists</h4>
                <div className="flex flex-wrap gap-2">
                  {favoriteArtists.map((artist, index) => (
                    <span key={index} className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">
                      {artist}
                    </span>
                  ))}
                  <button className="px-3 py-1 border border-border rounded-full text-text-secondary hover:text-text-primary hover:border-primary text-sm transition-colors">
                    + Add Artist
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-surface-elevated rounded-lg">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    {activity.type === 'artist' && <User className="w-4 h-4 text-primary" />}
                    {activity.type === 'genre' && <Music className="w-4 h-4 text-primary" />}
                    {activity.type === 'track' && <Heart className="w-4 h-4 text-primary" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-text-primary">
                      <span className="text-text-secondary">{activity.action}</span> {activity.item}
                    </p>
                    <p className="text-text-secondary text-sm">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Subscription */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Subscription</h3>
            
            {user?.subscriptionStatus === 'free' ? (
              <div>
                <div className="mb-4">
                  <p className="text-text-primary font-medium">Free Plan</p>
                  <p className="text-text-secondary text-sm">Basic music discovery</p>
                </div>
                <button onClick={handleUpgrade} className="w-full btn-accent flex items-center justify-center space-x-2">
                  <Crown className="w-4 h-4" />
                  <span>Upgrade to Pro</span>
                </button>
                <div className="mt-4 text-center">
                  <p className="text-text-secondary text-sm">$7/month</p>
                  <ul className="text-text-secondary text-xs mt-2 space-y-1">
                    <li>• Advanced analytics</li>
                    <li>• Trend predictions</li>
                    <li>• Early access alerts</li>
                    <li>• Priority support</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-1">
                    <Crown className="w-4 h-4 text-accent" />
                    <p className="text-text-primary font-medium">Pro Plan</p>
                  </div>
                  <p className="text-text-secondary text-sm">Full access to all features</p>
                </div>
                <div className="space-y-2">
                  <button className="w-full btn-primary">Manage Billing</button>
                  <button 
                    onClick={handleDowngrade}
                    className="w-full px-4 py-2 border border-border rounded-md text-text-secondary hover:text-text-primary hover:border-primary transition-colors"
                  >
                    Downgrade to Free
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Settings */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-primary font-medium">Trend Alerts</p>
                  <p className="text-text-secondary text-sm">Get notified about new trends</p>
                </div>
                <button
                  onClick={() => updatePreferences({ trendAlerts: !preferences.trendAlerts })}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    preferences.trendAlerts ? 'bg-primary' : 'bg-border'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    preferences.trendAlerts ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-primary font-medium">Early Access</p>
                  <p className="text-text-secondary text-sm">Beta features and predictions</p>
                </div>
                <button
                  onClick={() => updatePreferences({ earlyAccess: !preferences.earlyAccess })}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    preferences.earlyAccess ? 'bg-primary' : 'bg-border'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    preferences.earlyAccess ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
              </div>
            </div>
          </div>

          {/* Account Actions */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Account</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-2 text-text-secondary hover:text-text-primary hover:bg-surface-elevated rounded-md transition-colors">
                Export Data
              </button>
              <button className="w-full text-left px-4 py-2 text-text-secondary hover:text-text-primary hover:bg-surface-elevated rounded-md transition-colors">
                Privacy Settings
              </button>
              <button 
                onClick={logout}
                className="w-full text-left px-4 py-2 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-md transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile