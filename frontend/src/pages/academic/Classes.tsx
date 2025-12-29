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
    { key: 'name', title: 'Name', render: (r: ClassRow) => r.name },
    { key: 'actions', title: 'Action', render: (r: ClassRow) => (<div className="flex items-center gap-3"><button className="text-indigo-600 text-sm">Edit</button><button className="text-red-600 text-sm">Delete</button></div>) }
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Classes</h1>
          <div className="text-sm text-slate-400">Academic / Classes</div>
        </div>

        <div>
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md text-sm shadow-sm">+ Create Class</button>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <Table columns={columns} data={data as any} />
      </div>
    </div>
  )
}

export default Classes
