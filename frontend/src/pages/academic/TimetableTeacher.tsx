import React, { useEffect, useState } from 'react'
import { listTeacherTimetables } from '../../services/timetable'
import { Table } from '../../components/ui'

const TimetableTeacher: React.FC = () => {
  const [data, setData] = useState<any[]>([])

  useEffect(() => {
    fetch()
  }, [])

  const fetch = async () => {
    try {
      const res = await listTeacherTimetables()
      setData(res || [])
    } catch (err) {
      setData([])
    }
  }

  const columns = [{ key: 'id', title: 'ID', render: (r: any) => r.id }, { key: 'info', title: 'Info', render: (r: any) => JSON.stringify(r) }]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Teacher Time Table</h1>
          <div className="text-sm text-slate-400">Academic / Time Table</div>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="grid grid-cols-12 gap-4 items-end">
          <div className="col-span-4">
            <label className="text-sm text-slate-500 mb-1 block">Class</label>
            <select className="w-full p-2 border rounded text-sm">
              <option>Select Class</option>
            </select>
          </div>

          <div className="col-span-4">
            <label className="text-sm text-slate-500 mb-1 block">Subject</label>
            <select className="w-full p-2 border rounded text-sm">
              <option>Select Subject</option>
              <option>Maths</option>
            </select>
          </div>

          <div className="col-span-4 flex items-center justify-end">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded text-sm">Filter</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <Table columns={columns} data={data as any} />
      </div>
    </div>
  )
}

export default TimetableTeacher
