import React, { useEffect, useMemo, useState } from 'react'
import { listComplaints, createComplaint, deleteComplaint, Complaint } from '../../services/complaints'
import { Input, Button, Table } from '../../components/ui'

const Complaints: React.FC = () => {
  const [search, setSearch] = useState('')
  const [perPage, setPerPage] = useState(10)
  const [page, setPage] = useState(1)

  const [data, setData] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState<Partial<Complaint>>({ ref: '', complainant: '', against: '', type: '', status: 'Open', description: '' })

  useEffect(() => { fetch() }, [])

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await listComplaints()
      setData(res || [])
    } catch (err) {
      setData([])
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return data.filter((d) => {
      if (q && !(String(d.ref).toLowerCase().includes(q) || String(d.complainant).toLowerCase().includes(q) || String(d.against).toLowerCase().includes(q))) return false
      return true
    })
  }, [data, search])

  const total = filtered.length
  const pages = Math.max(1, Math.ceil(total / perPage))
  const paged = filtered.slice((page - 1) * perPage, page * perPage)

  const handleCreate = async () => {
    if (!form.ref || !form.complainant) return alert('Required')
    try {
      await createComplaint(form as Complaint)
      setShowModal(false)
      fetch()
    } catch (err) {
      alert('Failed to create')
    }
  }

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this complaint?')) return
    try {
      await deleteComplaint(id)
      fetch()
    } catch (err) {
      alert('Failed to delete')
    }
  }

  const downloadCSV = () => {
    const header = ['Ref', 'Complainant', 'Against', 'Type', 'Status', 'Description']
    const rows = filtered.map((r) => [r.ref, r.complainant, r.against || '', r.type || '', r.status || '', r.description || ''])
    const csv = [header, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `complaints_${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const columns = [
    { key: 'ref', title: 'Ref', render: (r: Complaint) => r.ref },
    { key: 'complainant', title: 'Complainant', render: (r: Complaint) => r.complainant },
    { key: 'against', title: 'Against', render: (r: Complaint) => r.against },
    { key: 'type', title: 'Type', render: (r: Complaint) => r.type },
    { key: 'status', title: 'Status', render: (r: Complaint) => r.status },
    { key: 'description', title: 'Description', render: (r: Complaint) => r.description },
    { key: 'actions', title: 'Action', render: (r: Complaint) => (
      <div className="flex items-center gap-2">
        <Button variant="ghost" className="text-red-600" onClick={() => handleDelete(r.id)}>Delete</Button>
      </div>
    ) }
  ]

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-2xl font-bold">Complaints</h1>
        <div className="text-sm text-slate-400">Dashboard / Front Office</div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm mb-4 border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-500">Row Per Page</div>
            <select className="p-2 border rounded" value={String(perPage)} onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1) }}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-64">
              <Input placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Button onClick={() => setShowModal(true)}>+ File Complaint</Button>
          </div>
        </div>

        <div className="w-full">
          <div className="flex items-center justify-between mb-3">
            <div />
            <div className="flex items-center gap-2">
              <Button variant="secondary" className="px-3 py-1" onClick={() => window.print()}>Print</Button>
              <Button variant="secondary" className="px-3 py-1" onClick={downloadCSV}>Download CSV</Button>
            </div>
          </div>

          <Table columns={columns} data={paged as any} emptyText="No data available in table" />

          <div className="mt-4 flex items-center justify-between">
            <div className="text-sm text-slate-500">Showing {total === 0 ? 0 : ((page - 1) * perPage) + 1} to {Math.min(page * perPage, total)} of {total} entries</div>
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <button disabled={page <= 1} className="px-2" onClick={() => setPage((p) => Math.max(1, p - 1))}>Prev</button>
              <div className="px-2">{page} / {pages}</div>
              <button disabled={page >= pages} className="px-2" onClick={() => setPage((p) => Math.min(pages, p + 1))}>Next</button>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="bg-white p-4 rounded w-96">
            <h3 className="text-lg font-semibold mb-2">File Complaint</h3>
            <div className="space-y-2">
              <div>
                <label className="text-sm block mb-1">Ref</label>
                <Input value={form.ref || ''} onChange={(e) => setForm((s) => ({ ...s, ref: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Complainant</label>
                <Input value={form.complainant || ''} onChange={(e) => setForm((s) => ({ ...s, complainant: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Against</label>
                <Input value={form.against || ''} onChange={(e) => setForm((s) => ({ ...s, against: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Type</label>
                <Input value={form.type || ''} onChange={(e) => setForm((s) => ({ ...s, type: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Description</label>
                <textarea className="w-full p-2 border rounded" value={form.description || ''} onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))} />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 justify-end">
              <button className="px-3 py-1 border rounded" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={handleCreate}>Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Complaints