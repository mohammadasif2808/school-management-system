import React, { useState, useRef } from 'react'
import Icon from '../../components/Icon'
import { Button } from '../../components/ui'

function formatDate(d: Date) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const formatISOToDDMM = (iso: string) => {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}-${m}-${y}`
}

const StudentAttendance: React.FC = () => {
  const [className, setClassName] = useState('')
  const [section, setSection] = useState('')
  const [date, setDate] = useState(formatDate(new Date()))
  const [students, setStudents] = useState<Array<{ id: number; name: string }>>([])
  const dateRef = useRef<HTMLInputElement | null>(null)

  const fetchStudents = () => {
    if (!className || !section || !date) return alert('Please select class, section and date')
    // Replace with actual API call
    setStudents([])
  }

  return (
    <div className="p-6">
      <div className="mb-4">
        <div className="text-xl font-semibold">Student Attendance</div>
        <div className="text-sm text-slate-400">Dashboard / Attendance</div>
      </div>

      <div className="bg-white rounded shadow p-6 mb-6">
        <div className="grid grid-cols-12 gap-4 items-end pb-4 border-b">
          <div className="col-span-3">
            <label className="text-sm text-slate-600 mb-1 block">Class *</label>
            <select className="w-full p-3 border rounded bg-white" value={className} onChange={(e) => setClassName(e.target.value)}>
              <option value="">Select Class</option>
              <option value="class-1">Class 1</option>
              <option value="class-2">Class 2</option>
            </select>
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-600 mb-1 block">Section *</label>
            <select className="w-full p-3 border rounded bg-slate-100" value={section} onChange={(e) => setSection(e.target.value)}>
              <option value="">Select Section</option>
              <option value="A">A</option>
              <option value="B">B</option>
            </select>
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-600 mb-1 block">Date *</label>
            <div className="relative">
              <input type="text" readOnly value={formatISOToDDMM(date)} className="w-full pr-12 p-3 border rounded bg-white" />
              <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 border rounded" onClick={() => dateRef.current?.click()}>
                <Icon name="calendar" className="w-4 h-4 text-slate-600" />
              </button>
              <input ref={dateRef} type="date" className="hidden" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>

          <div className="col-span-3">
            <Button className="flex items-center justify-center gap-2 w-full h-12 bg-indigo-600 text-white rounded" onClick={fetchStudents}>
              <Icon name="search" className="w-4 h-4 text-white" />
              <span>Fetch</span>
            </Button>
          </div>
        </div>

        <div className="mt-6 bg-slate-100 rounded p-8 text-center text-slate-500 min-h-[140px]">
          {students.length === 0 ? (
            <div>Select Class, Section and Date, then click "Fetch" to load students.</div>
          ) : (
            <div>{students.length} students loaded</div>
          )}
        </div>
      </div>

      {/* If students are loaded, show attendance table here */}
      {students.length > 0 && (
        <div className="bg-white rounded shadow p-4">
          {/* TODO: implement attendance table */}
        </div>
      )}
    </div>
  )
}

export default StudentAttendance
