import React, { useState } from 'react'
import PageHeader from '../../components/PageHeader'
import Button from '../../components/ui/Button'
import { createFeeHead } from '../../services/feeHeads'
import { useNavigate } from 'react-router-dom'

const FeeHeadCreate: React.FC = () => {
  const [code, setCode] = useState('')
  const [name, setName] = useState('')
  const [attributes, setAttributes] = useState('')
  const navigate = useNavigate()
  const [saving, setSaving] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    await createFeeHead({ code, name, attributes })
    setSaving(false)
    navigate('/fees/fee-heads')
  }

  return (
    <div className="p-6">
      <PageHeader title="Add Fee Head" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Fees Maker' }, { label: 'Fee Heads' }, { label: 'Add' }]} />

      <div className="bg-white rounded shadow p-4 max-w-xl">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-600 mb-1">Code</label>
            <input value={code} onChange={(e) => setCode(e.target.value)} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 border rounded" />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">Attributes</label>
            <input value={attributes} onChange={(e) => setAttributes(e.target.value)} className="w-full p-2 border rounded" />
          </div>
          <div className="flex gap-2">
            <Button type="submit" disabled={saving}>Save</Button>
            <Button variant="ghost" onClick={() => navigate('/fees/fee-heads')}>Cancel</Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default FeeHeadCreate