import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createResult, getResult, updateResult, Result } from '../../services/results'

const ResultForm: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [result, setResult] = useState<Result>({ student_name: '', exam: '', marks: 0, grade: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (id) {
      setLoading(true)
      getResult(Number(id))
        .then((data) => setResult(data))
        .catch(() => setError('Unable to load result'))
        .finally(() => setLoading(false))
    }
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (id) await updateResult(Number(id), result)
      else await createResult(result)
      navigate('/results')
    } catch (err) {
      setError('Save failed')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{id ? 'Edit' : 'New'} Result</h1>
      {error && <div className="text-red-600 mb-3">{error}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow max-w-lg">
        <div className="mb-3">
          <label className="block text-sm mb-1">Student name</label>
          <input value={result.student_name} onChange={(e) => setResult({ ...result, student_name: e.target.value })} className="w-full p-2 border rounded" required />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">Exam</label>
          <input value={result.exam} onChange={(e) => setResult({ ...result, exam: e.target.value })} className="w-full p-2 border rounded" required />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">Marks</label>
          <input type="number" value={result.marks} onChange={(e) => setResult({ ...result, marks: Number(e.target.value) })} className="w-full p-2 border rounded" />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-1">Grade</label>
          <input value={result.grade} onChange={(e) => setResult({ ...result, grade: e.target.value })} className="w-full p-2 border rounded" />
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-indigo-600 text-white rounded">Save</button>
          <button type="button" onClick={() => navigate('/results')} className="px-3 py-1 border rounded">Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default ResultForm