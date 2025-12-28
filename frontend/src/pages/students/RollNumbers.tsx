import React, { useState } from 'react'
import { Button } from '../../components/ui'

const RollNumbers: React.FC = () => {
  const [className, setClassName] = useState('')
  const [students, setStudents] = useState<Array<{ id: number; name: string; roll?: number }>>([])

  const fetchStudents = () => {
    // Mock fetch - in a real implementation, call API for students in class
    setStudents([])
  }

  return (
    <div className="p-6">
      <div className="mb-4">
        <div className="text-xl font-semibold">Manage Roll Numbers</div>
        <div className="text-sm text-slate-400">Dashboard / Students</div>
      </div>

      <div className="bg-white rounded shadow p-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="text-sm text-slate-600 mb-1 block">Select Class &amp; Section</label>
            <select className="w-full p-3 border rounded" value={className} onChange={(e) => setClassName(e.target.value)}>
              <option value="">Select Class</option>
              <option value="class-1">Class 1</option>
              <option value="class-2">Class 2</option>
            </select>
          </div>

          <div className="">
            <Button className="bg-indigo-600 text-white" onClick={fetchStudents}>Fetch Students</Button>
          </div>
        </div>

        <div className="mt-6 bg-slate-100 rounded p-6 text-center text-slate-500">
          {students.length === 0 ? (
            <div>Please select a class and click "Fetch Students" to manage roll numbers.</div>
          ) : (
            <div>Students list loaded ({students.length})</div>
          )}
        </div>
      </div>

      {students.length > 0 && (
        <div className="bg-white rounded shadow p-4">
          {/* Replace with a table to set roll numbers per student */}
          <div className="text-sm text-slate-600 mb-3">Students</div>
          <ul>
            {students.map((s) => (
              <li key={s.id} className="py-2 border-t">{s.name} — Roll: {s.roll ?? '-'}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default RollNumbers
