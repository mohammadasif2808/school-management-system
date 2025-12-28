import React from 'react'

const QuickLinks: React.FC = () => {
  const items = [
    { title: 'Calendar', icon: 'fa-regular fa-calendar', color: 'pastel-blue' },
    { title: 'Exam Result', icon: 'fa-solid fa-file-lines', color: 'pastel-pink' },
    { title: 'Attendance', icon: 'fa-solid fa-user-check', color: 'pastel-yellow' },
    { title: 'Fees', icon: 'fa-solid fa-money-bill', color: 'pastel-green' },
    { title: 'Home Works', icon: 'fa-solid fa-book', color: 'pastel-pink' },
    { title: 'Reports', icon: 'fa-solid fa-flag', color: 'pastel-blue' }
  ]

  return (
    <div className="grid grid-cols-3 gap-3">
      {items.map((it) => (
        <div key={it.title} className={`p-4 rounded shadow flex items-center gap-3 bg-${it.color} `}>
          <div className="w-12 h-12 rounded flex items-center justify-center bg-white/50">
            <i className={`${it.icon} text-xl text-slate-700`} />
          </div>
          <div className="text-sm font-medium">{it.title}</div>
        </div>
      ))}
    </div>
  )
}

export default QuickLinks