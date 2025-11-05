import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing() {
  const features = [
    {
      icon: '🧮',
      title: 'Aptitude Tests',
      description: 'Master quantitative aptitude, logical reasoning, and analytical skills'
    },
    {
      icon: '💻',
      title: 'Coding Challenges',
      description: 'Practice data structures, algorithms, and programming concepts'
    },
    {
      icon: '💬',
      title: 'Communication Skills',
      description: 'Improve verbal and written communication for interviews'
    },
    {
      icon: '🎯',
      title: 'Mock Interviews',
      description: 'Simulate real interview scenarios and get detailed feedback'
    }
  ]

  return (
    <div className="space-y-16 animate-fade-in">
      {/* Hero Section */}
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
            Master Your
            <span className="bg-gradient-to-r from-accent-400 to-primary-500 bg-clip-text text-transparent">
              {' '}Placement{' '}
            </span>
            Journey
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Comprehensive preparation platform for aptitude tests, coding challenges, 
            communication skills, and interview practice. Get placement ready with 
            our curated content and progress tracking.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link to="/signup" className="btn-primary text-lg px-8 py-4">
            Start Learning Free
          </Link>
          <Link to="/quizzes" className="btn-secondary text-lg px-8 py-4">
            Explore Quizzes
          </Link>
        </div>

        <div className="flex items-center justify-center space-x-8 text-slate-400 text-sm">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            <span>Free to use</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
            <span>Progress tracking</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
            <span>Expert content</span>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="card group hover:scale-105 transition-all duration-200 text-center">
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
            <p className="text-slate-300 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="card text-center">
        <h2 className="text-3xl font-bold text-white mb-8">Join Thousands of Successful Students</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-4xl font-bold text-accent-400 mb-2">10,000+</div>
            <div className="text-slate-300">Students Trained</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary-400 mb-2">500+</div>
            <div className="text-slate-300">Practice Questions</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-400 mb-2">85%</div>
            <div className="text-slate-300">Success Rate</div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="card text-center bg-gradient-to-r from-accent-500/10 to-primary-500/10 border-accent-500/20">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
        <p className="text-slate-300 mb-6 text-lg">
          Join our platform today and take the first step towards your dream placement.
        </p>
        <Link to="/signup" className="btn-primary text-lg px-8 py-4 inline-block">
          Get Started Now
        </Link>
      </div>
    </div>
  )
}