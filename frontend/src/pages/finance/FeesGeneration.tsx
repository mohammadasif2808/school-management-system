import React, { useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader'
import api from '../../services/api'
import { Button, Input } from '../../components/ui'
import Icon from '../../components/Icon'

const FeesGeneration: React.FC = () => {
  const [classes, setClasses] = useState<any[]>([])
  const [feeHeads, setFeeHeads] = useState<any[]>([])
  const [selectedClass, setSelectedClass] = useState<string | number>('')
  const [selectedFeeHead, setSelectedFeeHead] = useState<string | number>('')
  const [session, setSession] = useState('2025-2026')
  const [students, setStudents] = useState<any[]>([])
  const [selected, setSelected] = useState<Record<number, { amount: number }>>({})
  const [selectAll, setSelectAll] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  useEffect(() => {
    ;(async () => {
      try {
        const cls: any = await api.get('/classes')
        setClasses(cls.data || [])
      } catch (e) {
        setClasses([])
      }

      try {
        const fh: any = await api.get('/fee-heads')
        setFeeHeads(fh.data || [])
      } catch (e) {
        setFeeHeads([])
      }
    })()
  }, [])

  const fetchStudents = async () => {
    if (!selectedClass) return
    setLoading(true)
    try {
      const res: any = await api.get('/students')
      const list = (res.data || []).filter((s: any) => String(s.class_id) === String(selectedClass))
      setStudents(list)
      const map: Record<number, { amount: number }> = {}
      list.forEach((s: any) => (map[s.id] = { amount: 0 }))
      setSelected(map)
      setSelectAll(false)
    } catch (e) {
      setStudents([])
    } finally {
      setLoading(false)
    }
  }

  const toggleSelect = (id: number) => {
    setSelected((prev) => {
      const next = { ...(prev || {}) }
      if (next[id]) delete next[id]
      else next[id] = { amount: 0 }
      return next
    })
  }

  const onChangeAmount = (id: number, val: string) => {
    const num = Number(val) || 0
    setSelected((prev) => ({ ...(prev || {}), [id]: { amount: num } }))
  }

  const applyAmountToSelected = (amount: number) => {
    setSelected((prev) => {
      const next = { ...(prev || {}) }
      Object.keys(next).forEach((k) => (next[Number(k)].amount = amount))
      return next
    })
  }

  const doGenerate = async () => {
    if (!selectedFeeHead) return alert('Select a fee head')
    const studentEntries = Object.keys(selected).map((k) => ({ student_id: Number(k), amount: selected[Number(k)].amount }))
    if (studentEntries.length === 0) return alert('No students selected')

    setShowPreview(false)

    try {
      await api.post('/fees', { class_id: selectedClass, session, fee_head_id: selectedFeeHead, students: studentEntries })
      alert('Fees generated (mock)')
      // reset
      setStudents([])
      setSelected({})
    } catch (err) {
      alert('Failed to generate fees (mock)')
    }
  }

  return (
    <div className="p-6">
      <PageHeader title="Fees Maker - Generate" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Fees Maker' }, { label: 'Generate' }]} />

      <div className="bg-white p-4 rounded shadow mb-4">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-3">
            <label className="text-sm text-slate-500 mb-1 block">Select Class</label>
            <select className="w-full p-2 border rounded text-sm" value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
              <option value="">Select Class</option>
              {classes.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
            </select>
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-500 mb-1 block">Fee Head</label>
            <select className="w-full p-2 border rounded text-sm" value={selectedFeeHead} onChange={(e) => setSelectedFeeHead(e.target.value)}>
              <option value="">Select Fee Head</option>
              {feeHeads.map((fh) => (<option key={fh.id} value={fh.id}>{fh.name}</option>))}
            </select>
          </div>

          <div className="col-span-3">
            <label className="text-sm text-slate-500 mb-1 block">Session</label>
            <select className="w-full p-2 border rounded text-sm" value={session} onChange={(e) => setSession(e.target.value)}>
              <option>2025-2026</option>
              <option>2024-2025</option>
            </select>
          </div>

          <div className="col-span-3 flex items-end justify-end">
            <button onClick={fetchStudents} className="px-4 py-2 bg-indigo-600 text-white rounded">Fetch Students</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        {loading ? (
          <div>Loading…</div>
        ) : students.length === 0 ? (
          <div className="text-center text-slate-500 py-8">Select class + fee head and click "Fetch Students" to add generation amounts.</div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-4">
                <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={selectAll} onChange={(e) => {
                  const checked = e.target.checked
                  setSelectAll(checked)
                  if (checked) {
                    const map: Record<number, { amount: number }> = {}
                    students.forEach((s: any) => (map[s.id] = { amount: 0 }))
                    setSelected(map)
                  } else {
                    setSelected({})
                  }
                }} /> Select All</label>

                <div className="flex items-center gap-2">
                  <Input type="number" placeholder="Amount" onChange={(e) => applyAmountToSelected(Number(e.target.value) || 0)} />
                  <div className="text-sm text-slate-400">Apply to selected</div>
                </div>
              </div>

              <div>
                <Button onClick={() => setShowPreview(true)} className="bg-indigo-600 text-white px-4 py-2">Preview & Generate</Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-500">
                    <th className="p-2">#</th>
                    <th className="p-2">Student</th>
                    <th className="p-2">Admission No</th>
                    <th className="p-2">Contact</th>
                    <th className="p-2">Amount</th>
                    <th className="p-2">Select</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, idx) => (
                    <tr key={s.id} className="border-t">
                      <td className="p-2">{idx + 1}</td>
                      <td className="p-2">{s.name}</td>
                      <td className="p-2">{s.admission_no}</td>
                      <td className="p-2">{s.contact || '-'}</td>
                      <td className="p-2">
                        <input type="number" className="p-1 border rounded w-32" value={selected[s.id]?.amount ?? 0} onChange={(e) => onChangeAmount(s.id, e.target.value)} />
                      </td>
                      <td className="p-2">
                        <input type="checkbox" checked={!!selected[s.id]} onChange={() => toggleSelect(s.id)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Preview modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded shadow p-6 w-2/5">
            <h3 className="font-semibold mb-3">Preview Fees</h3>
            <div className="mb-2 text-sm text-slate-600">Head: {feeHeads.find(f => String(f.id) === String(selectedFeeHead))?.name || 'N/A'}</div>
            <div className="mb-2 text-sm text-slate-600">Students: {Object.keys(selected).length}</div>
            <div className="mb-3 text-sm">Total: <strong>{Object.keys(selected).reduce((sum, k) => sum + (selected[Number(k)].amount || 0), 0)}</strong></div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowPreview(false)} className="px-3 py-1 border rounded">Cancel</button>
              <button onClick={doGenerate} className="px-4 py-1 bg-indigo-600 text-white rounded">Generate</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default FeesGeneration
