import React, { useEffect, useState } from 'react'
import { listCategories, createCategory, deleteCategory, Category } from '../../services/categories'
import { Input, Button, Table } from '../../components/ui'

const FrontOfficeSetup: React.FC = () => {
  const [groupKey, setGroupKey] = useState('Visitor Purpose')
  const [name, setName] = useState('')
  const [data, setData] = useState<Category[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => { fetch() }, [])

  const fetch = async () => {
    setLoading(true)
    try {
      const res = await listCategories()
      setData(res || [])
    } catch (err) {
      setData([])
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = async () => {
    if (!name) return alert('Category name required')
    try {
      await createCategory({ group_key: groupKey, name })
      setName('')
      fetch()
    } catch (err) {
      alert('Failed to add')
    }
  }

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this category?')) return
    try {
      await deleteCategory(id)
      fetch()
    } catch (err) {
      alert('Failed to delete')
    }
  }

  const columns = [
    { key: 'group_key', title: 'Group Key', render: (r: Category) => r.group_key },
    { key: 'name', title: 'Category Name', render: (r: Category) => r.name },
    { key: 'actions', title: 'Actions', render: (r: Category) => (
      <div className="flex items-center gap-2">
        <Button variant="ghost" className="text-red-600" onClick={() => handleDelete(r.id)}>Delete</Button>
      </div>
    ) }
  ]

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-2xl font-bold">Front Office Setup</h1>
        <div className="text-sm text-slate-400">Dashboard / Front Office Setup</div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-4">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-3">Add Category</h3>
            <div>
              <label className="text-sm text-slate-500 mb-1 block">Group Key *</label>
              <select className="w-full p-2 border rounded text-sm" value={groupKey} onChange={(e) => setGroupKey(e.target.value)}>
                <option>Visitor Purpose</option>
              </select>
            </div>

            <div className="mt-3">
              <label className="text-sm text-slate-500 mb-1 block">Category Name *</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="mt-4">
              <Button onClick={handleAdd}>Add Category</Button>
            </div>
          </div>
        </div>

        <div className="col-span-8">
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold mb-3">Categories Master List</h3>
            <Table columns={columns} data={data as any} emptyText="No categories added yet" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default FrontOfficeSetup