import React from 'react'
import PageHeader from '../../components/PageHeader'

const FeesCollect: React.FC = () => {
  return (
    <div className="p-6">
      <PageHeader title="Fees Collection" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Fees Collection' }]} />

      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-4">
            <label className="text-sm text-slate-500 mb-1 block">Search</label>
            <input className="w-full p-2 border rounded" placeholder="Search by name or admission no" />
          </div>
          <div className="col-span-4">
            <label className="text-sm text-slate-500 mb-1 block">Payment Mode</label>
            <select className="w-full p-2 border rounded"><option>Cash</option><option>Card</option></select>
          </div>
          <div className="col-span-4 flex items-end justify-end">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded">Fetch</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <div className="text-center text-slate-500 py-8">Search and select a student to collect fees.</div>
      </div>
    </div>
  )
}

export default FeesCollect
