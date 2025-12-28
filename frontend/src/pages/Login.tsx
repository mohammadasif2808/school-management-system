import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login: React.FC = () => {
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: call API auth, set token, redirect
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <form onSubmit={handleSubmit} className="w-full max-w-md p-6 bg-white rounded shadow">
        <h2 className="text-xl font-bold mb-4">Sign in</h2>
        <div className="mb-3">
          <label className="block text-sm mb-1">Email</label>
          <input className="w-full p-2 border rounded" type="email" required />
        </div>
        <div className="mb-4">
          <label className="block text-sm mb-1">Password</label>
          <input className="w-full p-2 border rounded" type="password" required />
        </div>
        <button className="w-full py-2 bg-indigo-600 text-white rounded">Sign in</button>
      </form>
    </div>
  )
}

export default Login
