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
  const [classesList, setClassesList] = useState<string[]>(['Class 1','Class 2','Class 3'])
  const [sections, setSections] = useState<Array<{ id: number; section: string; medium?: string }>>([])
  const [loading, setLoading] = useState(false)
  const dateRef = useRef<HTMLInputElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)


  const handleClassChange = async (value: string) => {
    setClassName(value)
    setSection('')
    setSections([])

    // Prefer to use API to fetch sections by class name
    try {
      if (!value) return
      setLoading(true)
      const res = await fetch(`/attendance/student/get-sections?class_name=${encodeURIComponent(value)}`)
      if (!res.ok) throw new Error('Failed to load sections')
      const data = await res.json()
      // expected data to be array of sections
      setSections(data)
      setLoading(false)
    } catch (err) {
      setLoading(false)
      setSections([])
    }
  }

  const fetchStudents = async () => {
    if (!section || !date) return alert('Please select Class, Section and Date.')

    // Set hidden state and show loading
    if (containerRef.current) {
      containerRef.current.innerHTML = '<div class="text-center py-5"><div class="spinner-border text-primary" role="status"></div><p class="mt-2">Loading students...</p></div>'
    }

    try {
      const res = await fetch(`/attendance/student/fetch?school_class_id=${section}&date=${date}`, {
        headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' }
      })
      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || 'Server error')
      }
      const json = await res.json()
      if (json.html && containerRef.current) {
        containerRef.current.innerHTML = json.html
        // Initialize handlers for elements inside the returned HTML
        initializeAttendanceHandlers(containerRef.current)
      } else if (containerRef.current) {
        containerRef.current.innerHTML = '<div class="alert alert-warning">No data received from server.</div>'
      }
    } catch (err) {
      if (containerRef.current) containerRef.current.innerHTML = '<div class="alert alert-danger">Error fetching data. See console for details.</div>'
      console.error(err)
    }
  }

  // Initialize handlers that operate on the returned HTML
  const initializeAttendanceHandlers = (container: HTMLElement) => {
    // Event delegation for radios (attendance status)
    container.addEventListener('change', (e) => {
      const target = e.target as HTMLInputElement
      if (target && target.matches('input[type=radio][name^="attendance"]')) {
        toggleAttendanceInputs(target)
      }
    })

    // Handle mark-all buttons inside container
    container.addEventListener('click', (e) => {
      const t = e.target as HTMLElement
      if (!t) return
      const btn = t.closest('.mark-all-btn') as HTMLElement | null
      if (btn) {
        const status = btn.getAttribute('data-status')
        if (!status) return
        const radios = container.querySelectorAll(`input[type="radio"][value="${status}"]`) as NodeListOf<HTMLInputElement>
        radios.forEach(r => {
          r.checked = true
          toggleAttendanceInputs(r)
        })
      }
    })

    // Initialize existing checked radios
    const checked = container.querySelectorAll('input[type=radio][name^="attendance"]:checked') as NodeListOf<HTMLInputElement>
    checked.forEach((r) => toggleAttendanceInputs(r))
  }

  const toggleAttendanceInputs = (radio: HTMLInputElement) => {
    const match = radio.name.match(/\[(\d+)\]/)
    if (!match) return
    const studentId = match[1]
    const outTimeInput = document.getElementById('out_time_' + studentId) as HTMLInputElement | null
    const leaveReasonInput = document.getElementById('leave_reason_' + studentId) as HTMLInputElement | null
    if (!outTimeInput || !leaveReasonInput) return

    if (radio.value === 'half_day') {
      outTimeInput.style.display = 'block'
      outTimeInput.disabled = false
      leaveReasonInput.style.display = 'block'
      leaveReasonInput.disabled = false
    } else {
      outTimeInput.style.display = 'none'
      outTimeInput.disabled = true
      outTimeInput.value = ''
      leaveReasonInput.style.display = 'block'
      leaveReasonInput.disabled = false
    }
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
            <select className="w-full p-3 border rounded bg-white" value={className} onChange={(e) => handleClassChange(e.target.value)}>
              <option value="">Select Class</option>
              {classesList.length === 0 ? (
                <option value="">No classes available</option>
              ) : (
                classesList.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))
              )}
            </select>
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-600 mb-1 block">Section *</label>
            <select className="w-full p-3 border rounded bg-slate-100" value={section} onChange={(e) => setSection(e.target.value)} disabled={sections.length === 0}>
              <option value="">Select Section</option>
              {sections.map((s) => (
                <option key={s.id} value={s.id}>{s.section}{s.medium ? ` (${s.medium})` : ''}</option>
              ))}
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
          <div ref={containerRef} className="min-h-[80px]">
            <div>Select Class, Section and Date, then click "Fetch" to load students.</div>
          </div>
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
