import React from 'react'
import { Outlet, Link } from 'react-router-dom'

const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-slate-800 text-white p-4">
        <h2 className="text-xl font-bold">School</h2>
        <nav className="mt-6">
          <ul>
            <li className="my-2">
              <Link to="/" className="hover:underline">
                Dashboard
              </Link>
            </li>
            {/* More nav items */}
          </ul>
        </nav>
      </aside>

      <main className="flex-1 p-6 bg-slate-50">
        <header className="mb-6 flex items-center justify-between">
          <div className="text-lg font-semibold">Dashboard</div>
          <div>
            <button className="px-3 py-1 rounded bg-indigo-600 text-white">Logout</button>
          </div>
        </header>

        <section>
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export default MainLayout
