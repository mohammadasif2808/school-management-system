import React, { useEffect, useMemo, useState } from 'react'
import { listPhoneCalls, createPhoneCall, deletePhoneCall, PhoneCall } from '../../services/phoneCalls'
import { Table, Input, Button, Modal } from '../../components/ui'

const PhoneCalls: React.FC = () => {
  const [calls, setCalls] = useState<PhoneCall[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<PhoneCall>({ name: '', phone: '', date: '', type: 'Incoming', duration: '', note: '' })

  useEffect(() => {
    fetch()
  }, [])

  const fetch = async () => {
    setLoading(true)
    try {
      const data = await listPhoneCalls()
      setCalls(data)
    } catch (err) {
      setCalls([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async () => {
    try {
      await createPhoneCall(form)
      setModalOpen(false)
      setForm({ name: '', phone: '', date: '', type: 'Incoming', duration: '', note: '' })
      fetch()
    } catch (err) {
      alert('Create failed')
    }
  }

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this call log?')) return
    try {
      await deletePhoneCall(id)
      setCalls((s) => s.filter((v) => v.id !== id))
    } catch (err) {
      alert('Delete failed')
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return calls
    return calls.filter((v) => (v.name || '').toLowerCase().includes(q) || (v.phone || '').includes(q))
  }, [calls, search])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const current = Math.min(page, totalPages)
  const paged = filtered.slice((current - 1) * pageSize, current * pageSize)

  const columns = [
    { key: 'name', title: 'Name', render: (r: PhoneCall) => r.name },
    { key: 'phone', title: 'Phone', render: (r: PhoneCall) => r.phone },
    { key: 'date', title: 'Date', render: (r: PhoneCall) => r.date },
    { key: 'type', title: 'Type', render: (r: PhoneCall) => r.type },
    { key: 'duration', title: 'Duration', render: (r: PhoneCall) => r.duration },
    {
      key: 'actions',
      title: 'Action',
      render: (r: PhoneCall) => (
        <div className="flex items-center gap-2">
          <button className="text-indigo-600" onClick={() => { setForm(r); setModalOpen(true) }}>Edit</button>
          <button className="text-red-600" onClick={() => handleDelete(r.id)}>Delete</button>
        </div>
      )
    }
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Phone Call Log</h1>
          <div className="text-sm text-slate-400">Dashboard / Front Office</div>
        </div>

        <div>
          <Button className="text-sm" onClick={() => setModalOpen(true)}>+ Log Call</Button>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-500">Row Per Page</div>
            <select className="p-1 border rounded text-sm" value={String(pageSize)} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
            <div className="text-sm text-slate-400 ml-2">Entries</div>
          </div>

          <div className="w-64">
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        {paged.length === 0 ? (
          <div className="py-12 text-center text-slate-500">No data available in table</div>
        ) : (
          <Table columns={columns} data={paged as any} />
        )}

        <div className="flex justify-end mt-4">
          <div className="text-sm text-slate-500">Prev &nbsp;&nbsp; Next</div>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setForm({ name: '', phone: '', date: '', type: 'Incoming', duration: '', note: '' }) }} title={form?.id ? 'Edit Call' : 'Log Call'}>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm mb-1 block">Name</label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="text-sm mb-1 block">Phone</label>
            <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="text-sm mb-1 block">Date</label>
            <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </div>
          <div>
            <label className="text-sm mb-1 block">Type</label>
            <select className="w-full p-2 border rounded text-sm" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="Incoming">Incoming</option>
              <option value="Outgoing">Outgoing</option>
            </select>
          </div>
          <div>
            <label className="text-sm mb-1 block">Duration</label>
            <Input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="HH:MM:SS" />
          </div>
          <div className="col-span-2">
            <label className="text-sm mb-1 block">Note</label>
            <textarea className="w-full p-2 border rounded" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </div>
        </div>

        <div className="mt-4 flex gap-2 justify-end">
          <button className="px-3 py-1 border rounded" onClick={() => setModalOpen(false)}>Cancel</button>
          <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={handleCreate}>Save</button>
        </div>
      </Modal>
    </div>
  )
}

export default PhoneCalls