import React, { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Icon from '../../components/Icon'
import { Button } from '../../components/ui'

const FeesReport: React.FC = () => {
  const [classId, setClassId] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')

  return (
    <div className="p-6">
      <PageHeader title="Fees Reports" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Fees Reports' }]} />

      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-3">
            <label className="text-sm text-slate-500 mb-1 block">Class</label>
            <select className="w-full p-2 border rounded"><option>Select Class</option></select>
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-500 mb-1 block">Start Date</label>
            <input type="date" className="w-full p-2 border rounded" value={start} onChange={(e) => setStart(e.target.value)} />
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-500 mb-1 block">End Date</label>
            <input type="date" className="w-full p-2 border rounded" value={end} onChange={(e) => setEnd(e.target.value)} />
          </div>

          <div className="col-span-3 flex items-end justify-end">
            <Button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2"><Icon name="calendar" />Get Report</Button>
            <Button className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 ml-2"><Icon name="download" />Export</Button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <div className="text-center text-slate-500 py-8">Select criteria and click Get Report.</div>
      </div>
    </div>
  )
}

export default FeesReport
