import React, { useEffect, useState } from 'react'
import { listStudyMaterials } from '../../services/studyMaterials'
import { Table } from '../../components/ui'

const StudyMaterials: React.FC = () => {
  const [data, setData] = useState<any[]>([])

  useEffect(() => {
    fetch()
  }, [])

  const fetch = async () => {
    try {
      const res = await listStudyMaterials()
      setData(res || [])
    } catch (err) {
      setData([])
    }
  }

  const columns = [{ key: 'id', title: 'ID', render: (r: any) => r.id }, { key: 'title', title: 'Title', render: (r: any) => r.title }]

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Study Materials</h1>
          <div className="text-sm text-slate-400">Academic / Study Material</div>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <Table columns={columns} data={data as any} />
      </div>
    </div>
  )
}

export default StudyMaterials
