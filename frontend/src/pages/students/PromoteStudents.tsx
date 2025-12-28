import React, { useState } from 'react'
import { Button } from '../../components/ui'

const PromoteStudents: React.FC = () => {
  const [sourceClass, setSourceClass] = useState('')
  const [destClass, setDestClass] = useState('')
  const [students, setStudents] = useState<Array<{ id: number; name: string }>>([])

  const fetchStudents = () => {
    // mock fetch
    setStudents([
      { id: 1, name: 'John Doe' },
      { id: 2, name: 'Jane Smith' }
    ])
  }

  const promote = () => {
    if (!destClass) return alert('Select destination class')
    if (students.length === 0) return alert('No students selected')
    alert(`Promoted ${students.length} students to ${destClass}`)
  }

  return (
    <div className="p-6">
      <div className="mb-4">
        <div className="text-xl font-semibold">Promote Students</div>
        <div className="text-sm text-slate-400">Dashboard / Students</div>
      </div>

      <div className="bg-white rounded shadow p-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-6 bg-slate-100 rounded p-6">
            <h3 className="font-semibold mb-4">Select Source Class</h3>
            <div className="mb-4">
              <label className="text-sm text-slate-600 block mb-2">Class &amp; Section</label>
              <select className="w-full p-3 border rounded" value={sourceClass} onChange={(e) => setSourceClass(e.target.value)}>
                <option value="">Select Class</option>
                <option value="class-1">Class 1</option>
                <option value="class-2">Class 2</option>
              </select>
            </div>
            <Button className="bg-indigo-600 text-white">Fetch Students</Button>
          </div>

          <div className="col-span-6 bg-slate-100 rounded p-6">
            <h3 className="font-semibold mb-4">Select Destination Class</h3>
            <div className="mb-6">
              <label className="text-sm text-slate-600 block mb-2">Promote To Class &amp; Section</label>
              <select className="w-full p-3 border rounded" value={destClass} onChange={(e) => setDestClass(e.target.value)}>
                <option value="">Select Destination Class</option>
                <option value="class-2">Class 2</option>
                <option value="class-3">Class 3</option>
              </select>
            </div>

            <div className="text-slate-500">{students.length === 0 ? 'Select Source Class and click Fetch to see students.' : ''}</div>

            <div className="mt-6">
              <Button className="bg-green-500 text-white" onClick={promote}>Promote Selected Students</Button>
            </div>
          </div>
        </div>
      </div>

      {/* optional students list preview */}
      {students.length > 0 && (
        <div className="bg-white rounded shadow p-4 mt-6">
          <div className="text-sm text-slate-600 mb-3">Fetched Students</div>
          <ul className="divide-y">
            {students.map((s) => (
              <li key={s.id} className="py-2">{s.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default PromoteStudents
