import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createStudent, getStudent, updateStudent, Student } from '../../services/student'

const StudentForm: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState<Student>({ name: '', dob: '', gender: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (id) {
      setLoading(true)
      getStudent(Number(id))
        .then((data) => setStudent(data))
        .catch((err) => setError('Unable to load student'))
        .finally(() => setLoading(false))
    }
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (id) {
        await updateStudent(Number(id), student)
      } else {
        await createStudent(student)
      }
      navigate('/students')
    } catch (err) {
      setError('Save failed')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{id ? 'Edit' : 'New'} Student</h1>
      {error && <div className="text-red-600 mb-3">{error}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow max-w-lg">
        <div className="mb-3">
          <label className="block text-sm mb-1">Name</label>
          <input
            value={student.name}
            onChange={(e) => setStudent({ ...student, name: e.target.value })}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">DOB</label>
          <input
            type="date"
            value={student.dob}
            onChange={(e) => setStudent({ ...student, dob: e.target.value })}
            className="w-full p-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-1">Gender</label>
          <select
            value={student.gender}
            onChange={(e) => setStudent({ ...student, gender: e.target.value })}
            className="w-full p-2 border rounded"
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-indigo-600 text-white rounded">Save</button>
          <button type="button" onClick={() => navigate('/students')} className="px-3 py-1 border rounded">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default StudentForm
