import React from 'react'

const categoryIcons = {
  Aptitude: '🧮',
  Coding: '💻',
  Communication: '💬',
  Interview: '🎯'
}

const categoryColors = {
  Aptitude: 'from-blue-500 to-cyan-500',
  Coding: 'from-green-500 to-emerald-500',
  Communication: 'from-purple-500 to-violet-500',
  Interview: 'from-orange-500 to-red-500'
}

export default function ProgressWidget({ title, value }) {
  const icon = categoryIcons[title] || '📚'
  const colorClass = categoryColors[title] || 'from-accent-500 to-primary-500'

  return (
    <div className="card group hover:scale-105 transition-transform duration-200 cursor-pointer">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 bg-gradient-to-br ${colorClass} rounded-xl flex items-center justify-center text-xl`}>
            {icon}
          </div>
          <div>
            <h4 className="text-slate-200 font-medium">{title}</h4>
            <p className="text-slate-400 text-sm">Progress</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-white">{value}%</div>
          <div className="text-xs text-slate-400">Complete</div>
        </div>
      </div>
      
      <div className="progress-bar">
        <div 
          className={`progress-fill bg-gradient-to-r ${colorClass}`}
          style={{ width: `${value}%` }}
        />
      </div>
      
      <div className="mt-3 flex justify-between text-xs text-slate-400">
        <span>0%</span>
        <span>100%</span>
      </div>
    </div>
  )
}