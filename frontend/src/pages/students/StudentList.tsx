import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listStudents, deleteStudent, Student } from '../../services/student'

const StudentList: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    listStudents()
      .then((data) => setStudents(data))
      .catch((err) => setError(err?.message || 'Unable to load students'))
      .finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id?: number) => {
    if (!id) return
    if (!confirm('Delete this student?')) return
    try {
      await deleteStudent(id)
      setStudents((s) => s.filter((st) => st.id !== id))
    } catch (err) {
      alert('Delete failed')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Students</h1>
        <Link to="/students/new" className="px-3 py-1 bg-indigo-600 text-white rounded">
          Add Student
        </Link>
      </div>

      {loading ? (
        <div>Loading…</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : (
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="min-w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-4 py-2">#</th>
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">DOB</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="px-4 py-2">{s.id}</td>
                  <td className="px-4 py-2">{s.name}</td>
                  <td className="px-4 py-2">{s.dob || '-'}</td>
                  <td className="px-4 py-2">
                    <Link className="text-indigo-600 mr-3" to={`/students/${s.id}/edit`}>
                      Edit
                    </Link>
                    <button onClick={() => handleDelete(s.id)} className="text-red-600">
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

export default StudentList
