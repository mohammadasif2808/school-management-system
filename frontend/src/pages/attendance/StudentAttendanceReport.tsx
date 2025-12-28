import React, { useState } from 'react'
import Icon from '../../components/Icon'
import { Button } from '../../components/ui'

function formatDate(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${day}-${m}-${y}`
}

const StudentAttendanceReport: React.FC = () => {
  const [className, setClassName] = useState('')
  const [section, setSection] = useState('')
  const [start, setStart] = useState(() => {
    const d = new Date()
    d.setDate(d.getDate() - 27)
    return d.toISOString().slice(0, 10)
  })
  const [end, setEnd] = useState(() => new Date().toISOString().slice(0, 10))

  const startRef = React.useRef<HTMLInputElement | null>(null)
  const endRef = React.useRef<HTMLInputElement | null>(null)

  const formatISOToDDMM = (iso: string) => {
    if (!iso) return ''
    const [y, m, d] = iso.split('-')
    return `${d}-${m}-${y}`
  }

  const getReport = () => {
    // replace with API call
    alert('Generate report for selected range')
  }

  const exportReport = () => {
    alert('Export report (CSV)')
  }

  return (
    <div className="p-6">
      <div className="mb-4">
        <div className="text-xl font-semibold">Student Attendance Report</div>
        <div className="text-sm text-slate-400">Dashboard / Attendance Report</div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-3">
            <label className="text-sm text-slate-600 mb-1 block">Class</label>
            <select className="w-full p-3 border rounded" value={className} onChange={(e) => setClassName(e.target.value)}>
              <option value="">Select Class</option>
            </select>
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-600 mb-1 block">Section</label>
            <select className="w-full p-3 border rounded" value={section} onChange={(e) => setSection(e.target.value)}>
              <option value="">Select Section</option>
            </select>
          </div>

          <div className="col-span-2">
            <label className="text-sm text-slate-600 mb-1 block">Start Date</label>
            <div className="relative">
              <input type="text" readOnly className="w-full p-2 border rounded" value={formatISOToDDMM(start)} />
              <button type="button" className="absolute right-1 top-1/2 -translate-y-1/2 p-1" onClick={() => startRef.current?.click()}>
                <Icon name="calendar" className="w-4 h-4 text-slate-600" />
              </button>
              <input ref={startRef} type="date" className="hidden" value={start} onChange={(e) => setStart(e.target.value)} />
            </div>
          </div>

          <div className="col-span-2">
            <label className="text-sm text-slate-600 mb-1 block">End Date</label>
            <div className="relative">
              <input type="text" readOnly className="w-full p-2 border rounded" value={formatISOToDDMM(end)} />
              <button type="button" className="absolute right-1 top-1/2 -translate-y-1/2 p-1" onClick={() => endRef.current?.click()}>
                <Icon name="calendar" className="w-4 h-4 text-slate-600" />
              </button>
              <input ref={endRef} type="date" className="hidden" value={end} onChange={(e) => setEnd(e.target.value)} />
            </div>
          </div>

          <div className="col-span-2 flex gap-3 justify-end">
            <Button className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded" onClick={getReport}>
              <Icon name="calendar" className="w-4 h-4 text-white" />
              <span>Get Report</span>
            </Button>
            <Button className="flex items-center gap-2 px-6 py-2 bg-green-500 text-white rounded" onClick={exportReport}>
              <Icon name="download" className="w-4 h-4 text-white" />
              <span>Export</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentAttendanceReport
