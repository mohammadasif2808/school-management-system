import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Login: React.FC = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    try {
      await login(email, password)
      navigate('/')
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Unable to sign in')
    }
  }

  const mockEnabled = import.meta.env.VITE_USE_MOCK === 'true'

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <form onSubmit={handleSubmit} className="w-full max-w-md p-6 bg-white rounded shadow">
        <h2 className="text-xl font-bold mb-4">Sign in</h2>
        {error && <div className="mb-3 text-red-600">{error}</div>}
        {mockEnabled && (
          <div className="mb-3 p-2 bg-slate-50 text-sm text-slate-700 border rounded">
            <strong>Mock mode:</strong> Use <code>admin@example.com</code> / <code>password</code>
          </div>
        )}
        <div className="mb-3">
          <label className="block text-sm mb-1">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded"
            type="email"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-1">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded"
            type="password"
            required
          />
        </div>
        <button className="w-full py-2 bg-indigo-600 text-white rounded">Sign in</button>
      </form>
    </div>
  )
}

export default Login
