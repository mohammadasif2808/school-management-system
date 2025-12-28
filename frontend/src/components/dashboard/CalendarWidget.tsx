import React, { useMemo, useState } from 'react'

const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const CalendarWidget: React.FC = () => {
  const today = new Date()
  const [current, setCurrent] = useState(new Date(today.getFullYear(), today.getMonth(), 1))

  const monthLabel = useMemo(() => current.toLocaleString(undefined, { month: 'long', year: 'numeric' }), [current])

  const days = useMemo(() => {
    const firstDay = new Date(current.getFullYear(), current.getMonth(), 1)
    const lastDay = new Date(current.getFullYear(), current.getMonth() + 1, 0)
    const daysArray: (number | null)[] = []
    for (let i = 0; i < firstDay.getDay(); i++) daysArray.push(null)
    for (let d = 1; d <= lastDay.getDate(); d++) daysArray.push(d)
    return daysArray
  }, [current])

  return (
    <div className="bg-white rounded shadow p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-medium">{monthLabel}</div>
        <div className="flex gap-2">
          <button onClick={() => setCurrent(new Date(current.getFullYear(), current.getMonth() - 1, 1))} className="px-2 py-1 border rounded">
            &lt;
          </button>
          <button onClick={() => setCurrent(new Date(current.getFullYear(), current.getMonth() + 1, 1))} className="px-2 py-1 border rounded">
            &gt;
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-500 mb-2">
        {weekdays.map((w) => (
          <div key={w} className="py-1">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-sm">
        {days.map((d, i) => {
          const isToday = d === today.getDate() && current.getMonth() === today.getMonth() && current.getFullYear() === today.getFullYear()
          return (
            <div key={i} className={`py-2 rounded ${d ? 'bg-slate-50' : 'bg-transparent'}`}>
              <div className={`${isToday ? 'bg-indigo-600 text-white rounded-full w-7 h-7 mx-auto' : ''} `}>{d || ''}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CalendarWidget
