import React, { useEffect, useState } from 'react'
import { listClassrooms, createClassroom, updateClassroom, deleteClassroom, Classroom } from '../../services/classrooms'
import { Table, Input, Button, Modal } from '../../components/ui'

const Classrooms: React.FC = () => {
  const [data, setData] = useState<Classroom[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<Classroom>({ name: '', capacity: undefined, note: '', status: 'active' })

  const columns = [
    { key: 'name', title: 'Name', render: (r: Classroom) => r.name },
    { key: 'capacity', title: 'Capacity', render: (r: Classroom) => r.capacity ?? '-' },
    { key: 'status', title: 'Status', render: (r: Classroom) => (
      <div>
        {r.status === 'active' ? (
          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">Active</span>
        ) : (
          <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-700">Inactive</span>
        )}
      </div>
    )},
    {
      key: 'actions',
      title: 'Action',
      render: (r: Classroom) => (
        <div className="flex items-center gap-3">
          <button className="text-indigo-600 text-sm" onClick={() => { setForm(r); setModalOpen(true) }}>Edit</button>
          <button className="text-red-600 text-sm" onClick={() => handleDelete(r.id)}>Delete</button>
        </div>
      )
    }
  ]

  useEffect(() => {
    fetch()
  }, [])

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await listClassrooms()
      setData(res || [])
    } catch (err) {
      setData([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async () => {
    try {
      await createClassroom(form)
      setModalOpen(false)
      setForm({ name: '', capacity: undefined, note: '', status: 'active' })
      fetch()
    } catch (err) {
      alert('Create failed')
    }
  }

  const handleUpdate = async (id?: number) => {
    if (!id) return
    try {
      await updateClassroom(id, form)
      setModalOpen(false)
      setForm({ name: '', capacity: undefined, note: '', status: 'active' })
      fetch()
    } catch (err) {
      alert('Update failed')
    }
  }

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this classroom?')) return
    try {
      await deleteClassroom(id)
      setData((s) => s.filter((c) => c.id !== id))
    } catch (err) {
      alert('Delete failed')
    }
  }

  const filtered = data.filter((c) => (c.name || '').toLowerCase().includes(search.toLowerCase()))


  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Classrooms</h1>
          <div className="text-sm text-slate-400">Dashboard / Classrooms</div>
        </div>

        <div>
          <button
            onClick={() => { setForm({ name: '', capacity: undefined, note: '', status: 'active' }); setModalOpen(true) }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md text-sm shadow-sm"
          >
            + Create Classroom
          </button>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-500">Row Per Page</div>
            <select defaultValue={10} className="p-1 border rounded text-sm">
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
            <div className="text-sm text-slate-400">Entries</div>
          </div>

          <div className="w-64">
            <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
          </div>
        </div>

        <Table columns={columns as any} data={filtered as any} emptyText="No data available in table" />

        <div className="flex items-center justify-end mt-4 text-sm text-slate-500">
          <div className="mr-2 cursor-pointer">Prev</div>
          <div className="ml-2 cursor-pointer">Next</div>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setForm({ name: '', capacity: undefined, note: '', status: 'active' }) }} title={form?.id ? 'Edit Classroom' : 'Create Classroom'}>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm mb-1 block">Name</label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="text-sm mb-1 block">Capacity</label>
            <Input value={String(form.capacity ?? '')} onChange={(e) => setForm({ ...form, capacity: e.target.value ? Number(e.target.value) : undefined })} />
          </div>
          <div className="col-span-2">
            <label className="text-sm mb-1 block">Status</label>
            <select className="w-full p-2 border rounded text-sm" value={(form as any).status || 'active'} onChange={(e) => setForm((prev: any) => ({ ...prev, status: (e.target as HTMLSelectElement).value }))}>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="col-span-2">
            <label className="text-sm mb-1 block">Note</label>
            <textarea className="w-full p-2 border rounded" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </div>
        </div>

        <div className="mt-4 flex gap-2 justify-end">
          <button className="px-3 py-1 border rounded" onClick={() => { setModalOpen(false); setForm({ name: '', capacity: undefined, note: '' }) }}>Cancel</button>
          {form?.id ? (
            <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={() => handleUpdate(form.id)}>Save</button>
          ) : (
            <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={handleCreate}>Save</button>
          )}
        </div>
      </Modal>
    </div>
  )
}

export default Classrooms
