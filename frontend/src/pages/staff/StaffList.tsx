import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listStaff, deleteStaff, Staff } from '../../services/staff'

const StaffList: React.FC = () => {
  const [staff, setStaff] = useState<Staff[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    listStaff()
      .then((data) => setStaff(data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Staff</h1>
        <Link to="/staff/new" className="px-3 py-1 bg-indigo-600 text-white rounded">
          Add Staff
        </Link>
      </div>

      {loading ? (
        <div>Loading…</div>
      ) : (
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="min-w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-4 py-2">#</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Phone</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="px-4 py-2">{s.id}</td>
                  <td className="px-4 py-2">{s.name}</td>
                  <td className="px-4 py-2">{s.phone || '-'}</td>
                  <td className="px-4 py-2">
                    <Link className="text-indigo-600 mr-3" to={`/staff/${s.id}/edit`}>
                      Edit
                    </Link>
                    <button className="text-red-600" onClick={() => deleteStaff(s.id!)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default StaffList