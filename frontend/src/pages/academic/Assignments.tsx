import React, { useEffect, useState } from 'react'
import { listAssignments } from '../../services/assignments'
import { listClasses } from '../../services/classes'
import { Table } from '../../components/ui'

const Assignments: React.FC = () => {
  const [data, setData] = useState<any[]>([])
  const [classesMap, setClassesMap] = useState<Record<number, string>>({})

  useEffect(() => {
    fetch()
    listClasses().then((c) => {
      const map: Record<number, string> = {}
      (c || []).forEach((x: any) => { if (x?.id) map[x.id] = x.name })
      setClassesMap(map)
    })
  }, [])

  const fetch = async () => {
    try {
      const res = await listAssignments()
      setData(res || [])
    } catch (err) {
      setData([])
    }
  }

  const columns = [
    { key: 'id', title: 'ID', render: (r: any) => r.id },
    { key: 'title', title: 'Title', render: (r: any) => r.title },
    { key: 'class', title: 'Class', render: (r: any) => classesMap[r.class_id] || r.class_id || '-' }
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Assignments</h1>
          <div className="text-sm text-slate-400">Academic / Assignments</div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <Table columns={columns} data={data as any} />
      </div>
    </div>
  )
}

export default Assignments
