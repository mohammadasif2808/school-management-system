import React, { useEffect, useMemo, useState } from 'react'
import { listAdmissions, createAdmission, deleteAdmission, Admission } from '../../services/admissions'
import { Input, Button, Table } from '../../components/ui'

const AdmissionEnquiries: React.FC = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [perPage, setPerPage] = useState(10)
  const [page, setPage] = useState(1)

  const [data, setData] = useState<Admission[]>([])
  const [loading, setLoading] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState<Partial<Admission>>({ ref: '', name: '', phone: '', source: '', status: 'Open', next_follow_up: '', assigned_to: '' })

  useEffect(() => { fetch() }, [])

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await listAdmissions()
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
      if (status && d.status !== status) return false
      if (q && !(String(d.name).toLowerCase().includes(q) || String(d.phone).includes(q) || String(d.ref).toLowerCase().includes(q))) return false
      return true
    })
  }, [data, search, status])

  const total = filtered.length
  const pages = Math.max(1, Math.ceil(total / perPage))
  const paged = filtered.slice((page - 1) * perPage, page * perPage)

  const handleCreate = async () => {
    if (!form.ref || !form.name) return alert('Required')
    try {
      await createAdmission(form as Admission)
      setShowModal(false)
      fetch()
    } catch (err) {
      alert('Failed to create')
    }
  }

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this enquiry?')) return
    try {
      await deleteAdmission(id)
      fetch()
    } catch (err) {
      alert('Failed to delete')
    }
  }

  const downloadCSV = () => {
    const header = ['Ref', 'Name', 'Phone', 'Source', 'Status', 'Next Follow Up', 'Assigned To']
    const rows = filtered.map((r) => [r.ref, r.name, r.phone || '', r.source || '', r.status || '', r.next_follow_up || '', r.assigned_to || ''])
    const csv = [header, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `admissions_${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const columns = [
    { key: 'ref', title: 'Ref', render: (r: Admission) => r.ref },
    { key: 'name', title: 'Name', render: (r: Admission) => r.name },
    { key: 'phone', title: 'Phone', render: (r: Admission) => r.phone },
    { key: 'source', title: 'Source', render: (r: Admission) => r.source },
    { key: 'status', title: 'Status', render: (r: Admission) => r.status },
    { key: 'next_follow_up', title: 'Next Follow Up', render: (r: Admission) => r.next_follow_up },
    { key: 'assigned_to', title: 'Assigned To', render: (r: Admission) => r.assigned_to },
    { key: 'actions', title: 'Actions', render: (r: Admission) => (
      <div className="flex items-center gap-2">
        <Button variant="ghost" className="text-red-600" onClick={() => handleDelete(r.id)}>Delete</Button>
      </div>
    ) }
  ]

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Admission Enquiries</h1>
          <div className="text-sm text-slate-400">Dashboard / Front Office</div>
        </div>
        <div>
          <Button onClick={() => setShowModal(true)}>+ New Enquiry</Button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm mb-4 border">
        <div className="grid grid-cols-12 gap-4 items-start">
          <div className="col-span-5">
            <label className="text-sm text-slate-500 mb-1 block">Search</label>
            <Input placeholder="Search Name/Phone" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="col-span-4">
            <label className="text-sm text-slate-500 mb-1 block">Status</label>
            <select className="w-full p-2 border rounded text-sm" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Status</option>
              <option>Open</option>
              <option>Pending</option>
              <option>Closed</option>
            </select>
          </div>
          <div className="col-span-1 flex items-end">
            <Button onClick={() => setPage(1)}>Filter</Button>
          </div>

          <div className="col-span-2 flex items-center justify-end gap-3">
            <div className="text-sm">Row Per Page</div>
            <select className="p-2 border rounded" value={String(perPage)} onChange={(e) => { setPerPage(Number(e.target.value)); setPage(1) }}>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>

        <div className="mt-4">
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
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="bg-white p-4 rounded w-96">
            <h3 className="text-lg font-semibold mb-2">New Enquiry</h3>
            <div className="space-y-2">
              <div>
                <label className="text-sm block mb-1">Ref</label>
                <Input value={form.ref || ''} onChange={(e) => setForm((s) => ({ ...s, ref: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Name</label>
                <Input value={form.name || ''} onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Phone</label>
                <Input value={form.phone || ''} onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Source</label>
                <Input value={form.source || ''} onChange={(e) => setForm((s) => ({ ...s, source: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Next Follow Up</label>
                <Input type="date" value={form.next_follow_up || ''} onChange={(e) => setForm((s) => ({ ...s, next_follow_up: e.target.value }))} />
              </div>
              <div>
                <label className="text-sm block mb-1">Assigned To</label>
                <Input value={form.assigned_to || ''} onChange={(e) => setForm((s) => ({ ...s, assigned_to: e.target.value }))} />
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

export default AdmissionEnquiries