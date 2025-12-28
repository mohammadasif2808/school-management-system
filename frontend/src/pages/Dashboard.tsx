import React, { useEffect, useState } from 'react'
import api from '../services/api'

const Dashboard: React.FC = () => {
  const [summary, setSummary] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get('/dashboard/summary')
        setSummary(res.data)
      } catch (err) {
        // fallback mock data if backend not ready
        setSummary({ students: 1240, teachers: 85, classes: 34 })
      } finally {
        setLoading(false)
      }
    }

    fetchSummary()
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      {loading ? (
        <div>Loading…</div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded shadow">
            <div className="text-sm text-slate-500">Students</div>
            <div className="text-2xl font-bold">{summary.students}</div>
          </div>
          <div className="p-4 bg-white rounded shadow">
            <div className="text-sm text-slate-500">Teachers</div>
            <div className="text-2xl font-bold">{summary.teachers}</div>
          </div>
          <div className="p-4 bg-white rounded shadow">
            <div className="text-sm text-slate-500">Classes</div>
            <div className="text-2xl font-bold">{summary.classes}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
