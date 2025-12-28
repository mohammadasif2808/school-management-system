import React from 'react'
import Icon from '../Icon'

const QuickLinks: React.FC = () => {
  const items = [
    { title: 'Calendar', icon: 'calendar', color: 'pastel-blue' },
    { title: 'Exam Result', icon: 'list', color: 'pastel-pink' },
    { title: 'Attendance', icon: 'checkCircle', color: 'pastel-yellow' },
    { title: 'Fees', icon: 'money', color: 'pastel-green' },
    { title: 'Home Works', icon: 'book', color: 'pastel-pink' },
    { title: 'Reports', icon: 'flag', color: 'pastel-blue' }
  ]

  return (
    <div className="grid grid-cols-3 gap-3">
      {items.map((it) => (
        <div key={it.title} className={`p-4 rounded shadow flex items-center gap-3 bg-${it.color} `}>
          <div className="w-12 h-12 rounded flex items-center justify-center bg-white/50">
            <Icon name={it.icon} className="text-slate-700 w-6 h-6" />
          </div>
          <div className="text-sm font-medium">{it.title}</div>
        </div>
      ))}
    </div>
  )
}

export default QuickLinks