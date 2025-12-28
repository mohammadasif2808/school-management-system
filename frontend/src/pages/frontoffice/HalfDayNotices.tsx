import React, { useEffect, useMemo, useState } from 'react'
import { listHalfDayNotices, HalfDayNotice, deleteHalfDayNotice } from '../../services/halfDayNotices'
import { Input, Button, Table } from '../../components/ui'

const formatDate = (d: Date) => d.toISOString().slice(0, 10)

const HalfDayNotices: React.FC = () => {
  const [date, setDate] = useState<string>(formatDate(new Date()))
  const [classId, setClassId] = useState<string>('')
  const [classes, setClasses] = useState<any[]>([])

  const [notices, setNotices] = useState<HalfDayNotice[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchClasses()
    fetch()
  }, [])

  const fetchClasses = async () => {
    try {
      const api = (await import('../../services/api')).default
      const res: any = await api.get('/classes')
      setClasses(res.data || [])
    } catch (err) {
      setClasses([])
    }
  }

  const fetch = async () => {
    setLoading(true)
    try {
      const data = await listHalfDayNotices()
      setNotices(data)
    } catch (err) {
      setNotices([])
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(() => {
    return notices.filter((n) => {
      if (date && n.date !== date) return false
      if (classId && String(n.class_id) !== String(classId)) return false
      return true
    })
  }, [notices, date, classId])

  const handleFilter = () => {
    // currently client-side filter
    // in future we can call API with params
  }

  const handlePrint = () => {
    // simple print / download; for now call window.print
    window.print()
  }

  const columns = [
    { key: 'idx', title: '#', render: (_: any, idx?: number) => (idx ?? 0) + 1 },
    { key: 'student_name', title: 'Student Name', render: (r: HalfDayNotice) => r.student_name },
    { key: 'class_section', title: 'Class - Section', render: (r: HalfDayNotice) => r.class_section || '-' },
    { key: 'out_time', title: 'Out Time', render: (r: HalfDayNotice) => r.out_time || '-' },
    { key: 'reason', title: 'Reason', render: (r: HalfDayNotice) => r.reason || '-' },
    { key: 'actions', title: 'Actions', render: (r: HalfDayNotice) => (
      <div className="flex items-center gap-2">
        <Button variant="ghost" className="px-3 py-1 text-sm bg-red-500 text-white" onClick={async () => {
          if (!confirm('Delete this half day notice?')) return
          try {
            await deleteHalfDayNotice(r.id!)
            await fetch()
          } catch (err) {
            alert('Failed to delete')
          }
        }}>Delete</Button>
      </div>
    ) }
  ]

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-2xl font-bold">Half Day Notices</h1>
        <div className="text-sm text-slate-400">Dashboard / Front Office</div>
      </div>

      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-3">
            <label className="text-sm text-slate-500 mb-1 block">Date</label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-500 mb-1 block">Class</label>
            <select className="w-full p-2 border rounded text-sm" value={classId} onChange={(e) => setClassId(e.target.value)}>
              <option value="">All Classes</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="col-span-3 flex items-end">
            <Button className="w-full" onClick={handleFilter}>Filter</Button>
          </div>

          <div className="col-span-3 flex items-end justify-end">
            <Button variant="secondary" className="bg-teal-400 text-white" onClick={handlePrint}>Print / Download</Button>
          </div>
        </div>

        <div className="mt-4">
          <div className="bg-white rounded shadow p-4">
            <Table columns={columns} data={filtered as any} emptyText="No Half Day records found for this date." />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HalfDayNotices
