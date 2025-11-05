import React, { useEffect, useState } from 'react'
import client from '../api/client'
import { Link } from 'react-router-dom'

const categoryColors = {
  Aptitude: 'from-blue-500 to-cyan-500',
  Coding: 'from-green-500 to-emerald-500',
  Communication: 'from-purple-500 to-violet-500',
  Interview: 'from-orange-500 to-red-500'
}

const categoryIcons = {
  Aptitude: '🧮',
  Coding: '💻',
  Communication: '💬',
  Interview: '🎯'
}

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    client.get('/quizzes')
      .then(res => {
        setQuizzes(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  const categories = ['All', 'Aptitude', 'Coding', 'Communication', 'Interview']
  
  const filteredQuizzes = selectedCategory === 'All' 
    ? quizzes 
    : quizzes.filter(quiz => quiz.category === selectedCategory)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white">Practice Quizzes</h1>
        <p className="text-slate-300 text-lg">
          Test your knowledge and track your progress across different categories
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              selectedCategory === category
                ? 'bg-accent-500 text-white shadow-lg'
                : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700/60'
            }`}
          >
            {category !== 'All' && categoryIcons[category]} {category}
          </button>
        ))}
      </div>

      {/* Quiz Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredQuizzes.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-slate-300 mb-2">No quizzes found</h3>
            <p className="text-slate-400">
              {selectedCategory === 'All' 
                ? 'No quizzes available at the moment.' 
                : `No quizzes found in ${selectedCategory} category.`
              }
            </p>
          </div>
        ) : (
          filteredQuizzes.map(quiz => {
            const colorClass = categoryColors[quiz.category] || categoryColors.Coding
            const icon = categoryIcons[quiz.category] || '📚'
            
            return (
              <div key={quiz._id} className="card group hover:scale-105 transition-all duration-200">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${colorClass} rounded-xl flex items-center justify-center text-xl`}>
                    {icon}
                  </div>
                  <div>
                    <span className="inline-block px-3 py-1 bg-slate-700/60 text-slate-300 text-xs font-medium rounded-full">
                      {quiz.category}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-accent-400 transition-colors">
                  {quiz.title}
                </h3>
                
                <p className="text-slate-300 mb-4 line-clamp-3">
                  {quiz.description || 'Test your knowledge and improve your skills in this category.'}
                </p>
                
                <div className="flex items-center justify-between text-sm text-slate-400 mb-4">
                  <span>{quiz.questions?.length || 0} Questions</span>
                  <span>• 15 mins</span>
                </div>
                
                <Link 
                  to={`/quiz/${quiz._id}`}
                  className="btn-primary w-full text-center block"
                >
                  Start Quiz
                </Link>
              </div>
            )
          })
        )}
      </div>

      {/* Statistics */}
      {quizzes.length > 0 && (
        <div className="card text-center">
          <h3 className="text-xl font-semibold text-white mb-4">Quiz Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-2xl font-bold text-accent-400">{quizzes.length}</div>
              <div className="text-slate-300 text-sm">Total Quizzes</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary-400">
                {categories.filter(c => c !== 'All').length}
              </div>
              <div className="text-slate-300 text-sm">Categories</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">
                {quizzes.reduce((total, quiz) => total + (quiz.questions?.length || 0), 0)}
              </div>
              <div className="text-slate-300 text-sm">Total Questions</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-400">Free</div>
              <div className="text-slate-300 text-sm">All Content</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}