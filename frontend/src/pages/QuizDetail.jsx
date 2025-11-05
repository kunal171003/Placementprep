import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import client from '../api/client'
import AuthContext from '../context/AuthContext'

export default function QuizDetail() {
  const { id } = useParams()
  const { user } = useContext(AuthContext)
  const [quiz, setQuiz] = useState(null)
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [showResults, setShowResults] = useState(false)

  useEffect(() => {
    client.get(`/quizzes/${id}`)
      .then(res => setQuiz(res.data))
      .catch(err => console.error(err))
  }, [id])

  const selectAnswer = (questionIndex, optionIndex) => {
    setAnswers(prev => ({ ...prev, [questionIndex]: optionIndex }))
  }

  const nextQuestion = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const submitQuiz = async () => {
    if (!quiz) return
    let correct = 0
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.answerIndex) correct++
    })
    const calculated = Math.round((correct / quiz.questions.length) * 100)
    setScore(calculated)

      // Send attempt to backend; fallback to localStorage on failure
      try {
        await client.post('/attempts', {
          quizId: quiz._id,
          title: quiz.title,
          category: quiz.category,
          score: calculated,
          total: quiz.questions.length,
          correct,
          completedAt: new Date().toISOString()
        })
      } catch (_) {
        // Persist attempt locally per user for dashboard stats
        try {
          const key = user?._id ? `attempts_${user._id}` : 'attempts_anonymous'
          const existing = JSON.parse(localStorage.getItem(key) || '[]')
          const newAttempt = {
            quizId: quiz._id,
            title: quiz.title,
            category: quiz.category,
            score: calculated,
            total: quiz.questions.length,
            correct,
            completedAt: new Date().toISOString()
          }
          const rest = existing.filter(a => a.quizId !== quiz._id)
          localStorage.setItem(key, JSON.stringify([newAttempt, ...rest]))
        } catch (_) {}
      }
    setShowResults(true)
  }

  if (!quiz) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-500"></div>
      </div>
    )
  }

  if (showResults) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6 animate-fade-in">
        <div className="card">
          <div className="text-6xl mb-4">
            {score >= 80 ? '🎉' : score >= 60 ? '👏' : '📚'}
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h1>
          <p className="text-slate-300 mb-6">You scored {score}% on "{quiz.title}"</p>
          
          <div className="text-6xl font-bold text-accent-400 mb-4">{score}%</div>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">
                {quiz.questions.filter((q, i) => answers[i] === q.answerIndex).length}
              </div>
              <div className="text-slate-400 text-sm">Correct</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">
                {quiz.questions.filter((q, i) => answers[i] !== q.answerIndex).length}
              </div>
              <div className="text-slate-400 text-sm">Incorrect</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{quiz.questions.length}</div>
              <div className="text-slate-400 text-sm">Total</div>
            </div>
          </div>
          
          <div className="space-y-3">
            <a href="/quizzes" className="btn-primary w-full block text-center">
              Take Another Quiz
            </a>
            <a href="/dashboard" className="btn-secondary w-full block text-center">
              Back to Dashboard
            </a>
          </div>
        </div>
      </div>
    )
  }

  const question = quiz.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-white">{quiz.title}</h1>
          <span className="text-slate-400">
            {currentQuestion + 1} of {quiz.questions.length}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="card">
        <h2 className="text-xl font-semibold text-white mb-6">
          {currentQuestion + 1}. {question.text}
        </h2>
        
        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => selectAnswer(currentQuestion, index)}
              className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                answers[currentQuestion] === index
                  ? 'border-accent-500 bg-accent-500/10 text-white'
                  : 'border-slate-600 bg-slate-800/40 text-slate-300 hover:bg-slate-700/40'
              }`}
            >
              <span className="font-medium mr-3">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          {currentQuestion === quiz.questions.length - 1 ? (
            <button
              onClick={submitQuiz}
              className="btn-primary"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="btn-primary"
            >
              Next Question
            </button>
          )}
        </div>
      </div>
    </div>
  )
}