import React, { useEffect, useState } from 'react'
import api from '../services/api'
import MetricCard from '../components/dashboard/MetricCard'
import QuickLinks from '../components/dashboard/QuickLinks'
import FinancialCard from '../components/dashboard/FinancialCard'
import CalendarWidget from '../components/dashboard/CalendarWidget'
import PageHeader from '../components/PageHeader'

const Dashboard: React.FC = () => {
  const [summary, setSummary] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get('/dashboard/summary')
        setSummary(res.data)
      } catch (err) {
        setSummary({ students: 1240, teachers: 85, classes: 34, earnings: '$64,522.24', expenses: '$60,522.24' })
      } finally {
        setLoading(false)
      }
    }

    fetchSummary()
  }, [])

  return (
    <div>
      <PageHeader title="Admin Dashboard" crumbs={[{ label: 'Dashboard' }]} />

      <div className="grid grid-cols-12 gap-4">
        {/* Left metrics */}
        <div className="col-span-3 space-y-4">
          <MetricCard title="Total Students" value={summary?.students ?? '—'} color="#FFE9E9" subtitle="Active: 0 | Inactive: 0" />
          <MetricCard title="Total Teachers" value={summary?.teachers ?? '—'} color="#E9F3FF" subtitle="Active: 1 | Inactive: 0" />
          <MetricCard title="Total Classes" value={summary?.classes ?? '—'} color="#FFF7E6" subtitle="" />
        </div>

        {/* Center content */}
        <div className="col-span-6 space-y-4">
          <div className="bg-white rounded shadow p-4">
            <h2 className="font-semibold mb-3">Quick Links</h2>
            <QuickLinks />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FinancialCard title="Total Earnings" amount={summary?.earnings ?? '$0.00'} />
            <FinancialCard title="Total Expenses" amount={summary?.expenses ?? '$0.00'} />
          </div>

          <div className="bg-white rounded shadow p-4">
            <h3 className="font-medium mb-2">Attendance</h3>
            <div className="text-sm text-slate-500">Students / Teachers / Staff</div>
            <div className="mt-4">(Attendance chart placeholder)</div>
          </div>
        </div>

        {/* Right calendar */}
        <div className="col-span-3 space-y-4">
          <CalendarWidget />
          <div className="bg-white rounded shadow p-4">
            <h3 className="font-medium mb-2">Schedules</h3>
            <div className="text-sm text-slate-500">Upcoming Events</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
