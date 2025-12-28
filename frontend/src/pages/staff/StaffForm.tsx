import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createStaff, getStaff, updateStaff, Staff } from '../../services/staff'

const StaffForm: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [staff, setStaff] = useState<Staff>({ name: '', phone: '', designation: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (id) {
      setLoading(true)
      getStaff(Number(id))
        .then((data) => setStaff(data))
        .catch(() => setError('Unable to load staff'))
        .finally(() => setLoading(false))
    }
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (id) {
        await updateStaff(Number(id), staff)
      } else {
        await createStaff(staff)
      }
      navigate('/staff')
    } catch (err) {
      setError('Save failed')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{id ? 'Edit' : 'New'} Staff</h1>
      {error && <div className="text-red-600 mb-3">{error}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow max-w-lg">
        <div className="mb-3">
          <label className="block text-sm mb-1">Name</label>
          <input
            value={staff.name}
            onChange={(e) => setStaff({ ...staff, name: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">Phone</label>
          <input
            value={staff.phone}
            onChange={(e) => setStaff({ ...staff, phone: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-1">Designation</label>
          <input
            value={staff.designation}
            onChange={(e) => setStaff({ ...staff, designation: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-indigo-600 text-white rounded">Save</button>
          <button type="button" onClick={() => navigate('/staff')} className="px-3 py-1 border rounded">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default StaffForm
