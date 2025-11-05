import React, { useContext, useEffect, useState } from 'react'
import client from '../api/client'
import ProgressWidget from '../components/ProgressWidget'
import AuthContext from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useContext(AuthContext)
  const [progress, setProgress] = useState({ 
    Aptitude: 0, 
    Coding: 0, 
    Communication: 0, 
    Interview: 0 
  })
  const [recentQuizzes, setRecentQuizzes] = useState([])
  const [stats, setStats] = useState({
    totalQuizzes: 0,
    completedQuizzes: 0,
    averageScore: 0
  })

  useEffect(() => {
    // Fetch user progress (defaults to zeros)
    client.get('/users/me').then(res => {
      setProgress(res.data.progress || {
        Aptitude: 0, Coding: 0, Communication: 0, Interview: 0
      })
    }).catch(() => {})

    // Fetch recent quizzes then attempts from backend
    client.get('/quizzes').then(async res => {
      setRecentQuizzes(res.data.slice(0, 3))
      let completedQuizzes = 0
      let averageScore = 0
      try {
        const ares = await client.get('/attempts/me')
        const attempts = ares.data || []
        completedQuizzes = attempts.length
        averageScore = completedQuizzes
          ? Math.round(attempts.reduce((sum, a) => sum + (a.score || 0), 0) / completedQuizzes)
          : 0
      } catch (_) {
        // Fallback to localStorage if offline or API unavailable
        try {
          const key = user?._id ? `attempts_${user._id}` : 'attempts_anonymous'
          const attempts = JSON.parse(localStorage.getItem(key) || '[]')
          completedQuizzes = attempts.length
          averageScore = completedQuizzes
            ? Math.round(attempts.reduce((sum, a) => sum + (a.score || 0), 0) / completedQuizzes)
            : 0
        } catch (_) {}
      }
      setStats({
        totalQuizzes: res.data.length,
        completedQuizzes,
        averageScore
      })
    }).catch(() => {})
  }, [])

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold text-white">
          {getGreeting()}{user ? `, ${user.name}` : ''}! 👋
        </h1>
        <p className="text-slate-300 text-lg">
          Ready to continue your placement preparation journey?
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary-400">{stats.totalQuizzes}</div>
          <div className="text-slate-300 mt-1">Available Quizzes</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-accent-400">{stats.completedQuizzes}</div>
          <div className="text-slate-300 mt-1">Completed</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-400">{stats.averageScore}%</div>
          <div className="text-slate-300 mt-1">Average Score</div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-white">Your Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProgressWidget title="Aptitude" value={progress.Aptitude} />
          <ProgressWidget title="Coding" value={progress.Coding} />
          <ProgressWidget title="Communication" value={progress.Communication} />
          <ProgressWidget title="Interview" value={progress.Interview} />
        </div>
      </div>

      {/* Recent Quizzes */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">Recent Quizzes</h2>
          <a href="/quizzes" className="text-accent-400 hover:text-accent-300 font-medium">
            View All →
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentQuizzes.map(quiz => (
            <div key={quiz._id} className="card group hover:scale-105 transition-transform duration-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-primary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">Q</span>
                </div>
                <div>
                  <h4 className="font-medium text-white">{quiz.title}</h4>
                  <p className="text-xs text-slate-400">{quiz.category}</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm mb-4 line-clamp-2">
                {quiz.description}
              </p>
              <a 
                href={`/quiz/${quiz._id}`}
                className="inline-block btn-primary w-full text-center"
              >
                Start Quiz
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}