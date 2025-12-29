import React, { useEffect, useState } from 'react'
import { listSubjects, createSubject, updateSubject, deleteSubject, Subject } from '../../services/subjects'
import { listStaff, Staff } from '../../services/staff'
import { Table, Input, Button, Modal } from '../../components/ui'

const Subjects: React.FC = () => {
  const [data, setData] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const [staffList, setStaffList] = useState<Staff[]>([])
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<Subject>({ name: '', code: '', type: '', sort_order: 1, is_minor_subject: false, staff_ids: [] })

  useEffect(() => {
    fetch()
    listStaff().then((s) => setStaffList(s || []))
  }, [])

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await listSubjects()
      setData(res || [])
    } catch (err) {
      setData([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async () => {
    try {
      await createSubject(form)
      setModalOpen(false)
      setForm({ name: '', code: '', type: '', sort_order: 1, is_minor_subject: false, staff_ids: [] })
      fetch()
    } catch (err) {
      alert('Create failed')
    }
  }

  const handleUpdate = async (id?: number) => {
    if (!id) return
    try {
      await updateSubject(id, form)
      setModalOpen(false)
      setForm({ name: '', code: '', type: '', sort_order: 1, is_minor_subject: false, staff_ids: [] })
      fetch()
    } catch (err) {
      alert('Update failed')
    }
  }

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this subject?')) return
    try {
      await deleteSubject(id)
      setData((s) => s.filter((c) => c.id !== id))
    } catch (err) {
      alert('Delete failed')
    }
  }

  const filtered = data.filter((c) => {
    const q = search.toLowerCase()
    return (c.name || '').toLowerCase().includes(q) || (c.code || '').toLowerCase().includes(q) || (c.type || '').toLowerCase().includes(q)
  })

  const columns = [
    { key: 'sort_order', title: 'Sort Order', render: (r: Subject) => r.sort_order || '-' },
    { key: 'name', title: 'Name', render: (r: Subject) => <div><div className="font-medium">{r.name}</div></div> },
    { key: 'code', title: 'Code', render: (r: Subject) => r.code || '-' },
    { key: 'type', title: 'Type', render: (r: Subject) => r.type || '-' },
    { key: 'is_minor', title: 'Is Minor', render: (r: Subject) => (r.is_minor_subject ? <span className="text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-800">Yes</span> : <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-700">No</span>) },
    { key: 'teachers', title: 'Teachers', render: (r: Subject) => (
      <div className="flex flex-wrap gap-1">
        {(r.staff || []).map((t: any) => <span key={t.id} className="text-xs bg-slate-200 px-2 py-0.5 rounded">{t.name}</span>)}
      </div>
    ) },
    { key: 'actions', title: 'Action', render: (r: Subject) => (<div className="flex items-center gap-3"><button className="text-indigo-600 text-sm" onClick={() => { setForm({ ...r, staff_ids: (r.staff || []).map((s: any) => s.id) }); setModalOpen(true) }}>Edit</button><button className="text-red-600 text-sm" onClick={() => handleDelete(r.id)}>Delete</button></div>) }
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Subjects</h1>
          <div className="text-sm text-slate-400">Academic / Subject</div>
        </div>

        <div>
          <button onClick={() => { setForm({ name: '', code: '', type: '', sort_order: (data.length ? Math.max(...data.map(d => d.sort_order || 0)) + 1 : 1), is_minor_subject: false, staff_ids: [] }); setModalOpen(true) }} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md text-sm shadow-sm">+ Create Subject</button>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-500">Row Per Page</div>
            <select defaultValue={10} className="p-1 border rounded text-sm"><option value={5}>5</option><option value={10}>10</option><option value={20}>20</option></select>
            <div className="text-sm text-slate-400">Entries</div>
          </div>

          <div className="w-64">
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, code or type" />
          </div>
        </div>

        <Table columns={columns as any} data={filtered as any} emptyText="No data available in table" />

        <div className="flex items-center justify-end mt-4 text-sm text-slate-500"><div className="mr-2 cursor-pointer">Prev</div><div className="ml-2 cursor-pointer">Next</div></div>
      </div>

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setForm({ name: '', code: '', type: '', sort_order: 1, is_minor_subject: false, staff_ids: [] }) }} title={(form as any)?.id ? 'Edit Subject' : 'Create Subject'}>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm mb-1 block">Name</label>
            <Input value={(form as any).name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="text-sm mb-1 block">Code</label>
            <Input value={(form as any).code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
          </div>
          <div>
            <label className="text-sm mb-1 block">Type</label>
            <Input value={(form as any).type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
          </div>
          <div>
            <label className="text-sm mb-1 block">Sort Order</label>
            <Input type="number" value={(form as any).sort_order} onChange={(e) => setForm({ ...form, sort_order: Number((e.target as HTMLInputElement).value) })} />
          </div>
          <div className="col-span-2">
            <label className="text-sm mb-1 block">Is Minor Subject</label>
            <div className="flex items-center gap-3"><label className="inline-flex items-center gap-2"><input type="checkbox" checked={(form as any).is_minor_subject} onChange={(e) => setForm({ ...form, is_minor_subject: (e.target as HTMLInputElement).checked })} /> <span className="text-sm">Mark as minor subject</span></label></div>
          </div>
          <div className="col-span-2">
            <label className="text-sm mb-1 block">Teachers</label>
            <select multiple value={(form as any).staff_ids?.map(String) || []} onChange={(e) => {
              const opts = Array.from((e.target as HTMLSelectElement).selectedOptions).map(o => Number(o.value))
              setForm({ ...form, staff_ids: opts })
            }} className="w-full p-2 border rounded text-sm h-32">
              {staffList.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
        </div>

        <div className="mt-4 flex gap-2 justify-end">
          <button className="px-3 py-1 border rounded" onClick={() => { setModalOpen(false); setForm({ name: '', code: '', type: '', sort_order: 1, is_minor_subject: false, staff_ids: [] }) }}>Cancel</button>
          {(form as any)?.id ? (
            <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={() => handleUpdate((form as any).id)}>Save</button>
          ) : (
            <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={handleCreate}>Save</button>
          )}
        </div>
      </Modal>
    </div>
  )
}

export default Subjects
