import React, { useEffect, useState } from 'react'
import { listClassTimetables } from '../../services/timetable'
import { Table } from '../../components/ui'

const Timetable: React.FC = () => {
  const [data, setData] = useState<any[]>([])

  useEffect(() => {
    fetch()
  }, [])

  const fetch = async () => {
    try {
      const res = await listClassTimetables()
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
          <h1 className="text-2xl font-bold">Class Time Table</h1>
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
            <label className="text-sm text-slate-500 mb-1 block">Section</label>
            <select className="w-full p-2 border rounded text-sm">
              <option>Select Section</option>
            </select>
          </div>

          <div className="col-span-4 flex items-center justify-end">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded text-sm">Filter</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        {/* Timetable grid */}
        {data && data.length ? (
          (() => {
            const tt = data[0] // use first timetable for now
            const days = tt.days || []
            // collect unique times across days to build header
            const timesSet = new Set<string>()
            days.forEach((d: any) => d.periods.forEach((p: any) => timesSet.add(p.time)))
            const times = Array.from(timesSet)
            return (
              <div className="overflow-auto">
                <table className="w-full table-fixed border-collapse">
                  <thead>
                    <tr>
                      <th className="border p-2 text-left">Day</th>
                      {times.map((t: string) => (
                        <th key={t} className="border p-2 text-left">{t}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {days.map((d: any) => (
                      <tr key={d.day}>
                        <td className="border p-2 align-top font-medium">{d.day}</td>
                        {times.map((t: string) => {
                          const period = (d.periods || []).find((p: any) => p.time === t)
                          return (
                            <td key={t} className="border p-2 align-top">
                              {period ? (
                                <div>
                                  <div className="font-medium">{period.subject}</div>
                                  <div className="text-sm text-slate-500">{period.teacher || period.class || ''}</div>
                                  <div className="text-xs text-slate-400">{period.room || ''}</div>
                                </div>
                              ) : (
                                <div className="text-slate-400">-</div>
                              )}
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          })()
        ) : (
          <div className="text-center text-slate-500">No timetable data available</div>
        )}
      </div>
    </div>
  )
}

export default Timetable
