import React, { useEffect, useState } from 'react'
import { listClasses, ClassRow } from '../../services/classes'
import { Table } from '../../components/ui'

const Classes: React.FC = () => {
  const [data, setData] = useState<ClassRow[]>([])

  useEffect(() => {
    fetch()
  }, [])

  const fetch = async () => {
    try {
      const res = await listClasses()
      setData(res || [])
    } catch (err) {
      setData([])
    }
  }

  const columns = [
    { key: 'id', title: 'ID', render: (r: ClassRow) => r.id },
    { key: 'name', title: 'Name', render: (r: ClassRow) => r.name }
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Classes</h1>
          <div className="text-sm text-slate-400">Academic / Classes</div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <Table columns={columns} data={data as any} />
      </div>
    </div>
  )
}

export default Classes
