import React, { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Button from '../../components/ui/Button'
import { useNavigate } from 'react-router-dom'

const ClassFeePlanCreate: React.FC = () => {
  const [year, setYear] = useState('2025-2026')
  const [className, setClassName] = useState('')
  const [planName, setPlanName] = useState('')
  const navigate = useNavigate()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    // mock create - in future hook to service
    navigate('/fees/class-fee-plans')
  }

  return (
    <div className="p-6">
      <PageHeader title="Add Fee Plan" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Fees Maker' }, { label: 'Class Fee Plans' }, { label: 'Add' }]} />
      <div className="bg-white rounded shadow p-4 max-w-xl">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Academic Year</label>
            <select value={year} onChange={(e) => setYear(e.target.value)} className="w-full p-2 border rounded">
              <option>2025-2026</option>
              <option>2024-2025</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">Class</label>
            <input value={className} onChange={(e) => setClassName(e.target.value)} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm mb-1">Plan Name</label>
            <input value={planName} onChange={(e) => setPlanName(e.target.value)} className="w-full p-2 border rounded" />
          </div>
          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <Button variant="ghost" onClick={() => navigate('/fees/class-fee-plans')}>Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ClassFeePlanCreate