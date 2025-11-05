import React, { useContext, useState, useEffect } from 'react'
import AuthContext from '../context/AuthContext'
import client from '../api/client'

export default function Profile() {
  const { user } = useContext(AuthContext)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (user) {
      setName(user.name)
      setEmail(user.email)
    }
  }, [user])

  const save = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    
    try {
      await client.put('/users/me', { name, email })
      setMessage('Profile updated successfully!')
    } catch (err) {
      console.error(err)
      setMessage('Error updating profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-accent-500 to-primary-500 rounded-full mx-auto mb-4 flex items-center justify-center">
          <span className="text-white text-2xl font-bold">
            {user?.name?.charAt(0)?.toUpperCase()}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-white">Profile Settings</h1>
        <p className="text-slate-300">Manage your account information</p>
      </div>

      {/* Profile Form */}
      <div className="card">
        <h2 className="text-xl font-semibold text-white mb-6">Personal Information</h2>
        
        {message && (
          <div className={`mb-4 p-3 rounded-lg text-sm ${
            message.includes('Error') 
              ? 'bg-red-500/10 border border-red-500/20 text-red-400'
              : 'bg-green-500/10 border border-green-500/20 text-green-400'
          }`}>
            {message}
          </div>
        )}

        <form onSubmit={save} className="space-y-6">
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              Full Name
            </label>
            <input 
              type="text"
              value={name} 
              onChange={e => setName(e.target.value)}
              className="input-field w-full"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              Email Address
            </label>
            <input 
              type="email"
              value={email} 
              onChange={e => setEmail(e.target.value)}
              className="input-field w-full"
              required
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>

      {/* Account Stats */}
      <div className="card">
        <h2 className="text-xl font-semibold text-white mb-6">Account Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-accent-400">15</div>
            <div className="text-slate-300 text-sm">Quizzes Taken</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-400">78%</div>
            <div className="text-slate-300 text-sm">Average Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">7</div>
            <div className="text-slate-300 text-sm">Days Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">12</div>
            <div className="text-slate-300 text-sm">Achievements</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-white mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="/dashboard" className="btn-secondary text-center">
            View Dashboard
          </a>
          <a href="/quizzes" className="btn-secondary text-center">
            Browse Quizzes
          </a>
          <button className="btn-secondary">
            Download Progress Report
          </button>
          <button className="btn-secondary">
            Reset Progress
          </button>
        </div>
      </div>
    </div>
  )
}