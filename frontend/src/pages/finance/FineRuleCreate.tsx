import React, { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Button from '../../components/ui/Button'
import { useNavigate } from 'react-router-dom'

const FineRuleCreate: React.FC = () => {
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState(0)
  const navigate = useNavigate()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    // mock create
    navigate('/fees/fine-rules')
  }

  return (
    <div className="p-6">
      <PageHeader title="Add Fine Rule" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Fees Maker' }, { label: 'Fee Fine Rules' }, { label: 'Add' }]} />
      <div className="bg-white rounded shadow p-4 max-w-xl">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm mb-1">Description</label>
            <input value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm mb-1">Penalty Amount</label>
            <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full p-2 border rounded" />
          </div>
          <div className="flex gap-2">
            <Button type="submit">Save</Button>
            <Button variant="ghost" onClick={() => navigate('/fees/fine-rules')}>Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default FineRuleCreate