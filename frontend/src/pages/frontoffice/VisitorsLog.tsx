import React, { useEffect, useMemo, useState } from 'react'
import { listVisitors, createVisitor, deleteVisitor, Visitor } from '../../services/visitors'
import { Table, Input, Button, Modal } from '../../components/ui'

const VisitorsLog: React.FC = () => {
  const [visitors, setVisitors] = useState<Visitor[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<Visitor>({ name: '', purpose: '', phone: '', visited_person: '', in_time: '', out_time: '', note: '' })

  useEffect(() => {
    fetch()
  }, [])

  const fetch = async () => {
    setLoading(true)
    try {
      const data = await listVisitors()
      setVisitors(data)
    } catch (err) {
      setVisitors([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async () => {
    try {
      await createVisitor(form)
      setModalOpen(false)
      setForm({ name: '', purpose: '', phone: '', visited_person: '', in_time: '', out_time: '', note: '' })
      fetch()
    } catch (err) {
      alert('Create failed')
    }
  }

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this visitor entry?')) return
    try {
      await deleteVisitor(id)
      setVisitors((s) => s.filter((v) => v.id !== id))
    } catch (err) {
      alert('Delete failed')
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return visitors
    return visitors.filter((v) => (v.name || '').toLowerCase().includes(q) || (v.purpose || '').toLowerCase().includes(q))
  }, [visitors, search])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const current = Math.min(page, totalPages)
  const paged = filtered.slice((current - 1) * pageSize, current * pageSize)

  const columns = [
    { key: 'id', title: 'ID', render: (r: Visitor) => r.id },
    { key: 'name', title: 'Name', render: (r: Visitor) => r.name },
    { key: 'purpose', title: 'Purpose', render: (r: Visitor) => r.purpose },
    { key: 'visited_person', title: 'Visited Person', render: (r: Visitor) => r.visited_person },
    { key: 'in_time', title: 'In Time', render: (r: Visitor) => r.in_time },
    { key: 'out_time', title: 'Out Time', render: (r: Visitor) => r.out_time || '-' },
    {
      key: 'actions',
      title: 'Action',
      render: (r: Visitor) => (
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
          <h1 className="text-2xl font-bold">Visitors Log</h1>
          <div className="text-sm text-slate-400">Dashboard / Front Office</div>
        </div>

        <div>
          <Button className="text-sm" onClick={() => setModalOpen(true)}>+ Add Visitor</Button>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-5">
            <label className="text-sm text-slate-500 mb-1 block">Search</label>
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search Name/Phone" />
          </div>

          <div className="col-span-4">
            <label className="text-sm text-slate-500 mb-1 block">Purpose</label>
            <select className="w-full p-2 border rounded text-sm" value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })}>
              <option value="">All Purposes</option>
              <option value="Admission Enquiry">Admission Enquiry</option>
              <option value="Complaint">Complaint</option>
            </select>
          </div>

          <div className="col-span-3 flex items-end justify-end">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded text-sm">Filter</button>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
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
        <Table columns={columns} data={paged as any} />

        {paged.length === 0 && <div className="py-12 text-center text-slate-500">No data available in table</div>}

        <div className="flex justify-end mt-4">
          <div className="text-sm text-slate-500">Prev &nbsp;&nbsp; Next</div>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setForm({ name: '', purpose: '', phone: '', visited_person: '', in_time: '', out_time: '', note: '' }) }} title={form?.id ? 'Edit Visitor' : 'Add Visitor'}>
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
            <label className="text-sm mb-1 block">Purpose</label>
            <Input value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })} />
          </div>
          <div>
            <label className="text-sm mb-1 block">Visited Person</label>
            <Input value={form.visited_person} onChange={(e) => setForm({ ...form, visited_person: e.target.value })} />
          </div>
          <div>
            <label className="text-sm mb-1 block">In Time</label>
            <Input value={form.in_time} onChange={(e) => setForm({ ...form, in_time: e.target.value })} placeholder="YYYY-MM-DD HH:MM" />
          </div>
          <div>
            <label className="text-sm mb-1 block">Out Time</label>
            <Input value={form.out_time} onChange={(e) => setForm({ ...form, out_time: e.target.value })} placeholder="YYYY-MM-DD HH:MM" />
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

export default VisitorsLog
