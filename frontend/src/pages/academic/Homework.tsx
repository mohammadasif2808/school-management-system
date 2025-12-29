import React, { useEffect, useState } from 'react'
import { listHomework } from '../../services/homework'
import { listClasses } from '../../services/classes'
import { Table } from '../../components/ui'

const Homework: React.FC = () => {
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
      const res = await listHomework()
      setData(res || [])
    } catch (err) {
      setData([])
    }
  }

  const columns = [
    { key: 'id', title: 'ID', render: (r: any) => r.id },
    { key: 'title', title: 'Title', render: (r: any) => r.title },
    { key: 'class', title: 'Class', render: (r: any) => classesMap[r.class_id] || r.class_id || '-' },
    { key: 'due_date', title: 'Due Date', render: (r: any) => r.due_date || '-' }
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Homework</h1>
          <div className="text-sm text-slate-400">Academic / Homework</div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <Table columns={columns} data={data as any} />
      </div>
    </div>
  )
}

export default Homework
