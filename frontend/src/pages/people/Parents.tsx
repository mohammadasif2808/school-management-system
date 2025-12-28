import React, { useState } from 'react'
import Icon from '../../components/Icon'
import { Button, Input } from '../../components/ui'
import Table from '../../components/ui/Table'

const Parents: React.FC = () => {
  const [classFilter, setClassFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [keyword, setKeyword] = useState('')
  const [hasSiblings, setHasSiblings] = useState(false)

  const columns = [
    { key: 'name', title: 'Name', render: () => '' },
    { key: 'type', title: 'Type', render: () => '' },
    { key: 'contact', title: 'Contact', render: () => '' },
    { key: 'children', title: 'Children (Class)', render: () => '' },
    { key: 'is_primary', title: 'Is Primary', render: () => '' }
  ]

  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <div className="text-xl font-semibold mb-1">Guardians</div>
          <div className="text-sm text-slate-400">Dashboard / Guardians</div>
        </div>
        <div>
          <Button variant="secondary" className="flex items-center gap-2"><Icon name="list" /> Export</Button>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4 mb-6">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-3">
            <label className="text-sm text-slate-600 mb-1 block">Class</label>
            <select className="w-full p-2 border rounded text-sm" value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
              <option value="">Select Class</option>
            </select>
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-600 mb-1 block">Type</label>
            <select className="w-full p-2 border rounded text-sm" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="">Select Type</option>
            </select>
          </div>

          <div className="col-span-4">
            <label className="text-sm text-slate-600 mb-1 block">Keyword</label>
            <Input placeholder="Name, Email, Phone..." value={keyword} onChange={(e) => setKeyword(e.target.value)} />
          </div>

          <div className="col-span-2 flex items-center">
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" checked={hasSiblings} onChange={(e) => setHasSiblings(e.target.checked)} />
              <span>Has Siblings?</span>
            </label>
          </div>
        </div>

        <div className="mt-4">
          <Button className="mr-2">Search</Button>
          <Button variant="ghost">Reset</Button>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <Table columns={columns} data={[]} emptyText="No guardians found." />
      </div>
    </div>
  )
}

export default Parents
