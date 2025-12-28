import React, { useState } from 'react'
import { Outlet, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const MainLayout: React.FC = () => {
  const { user, logout } = useAuth()
  const [frontOfficeOpen, setFrontOfficeOpen] = useState(false)

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-56 bg-white border-r flex flex-col">
        <div className="px-3 py-3 flex items-center gap-3 border-b">
          <div className="w-7 h-7 rounded bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">SF</div>
          <div>
            <div className="text-sm font-semibold">School Name</div>
            <div className="text-xs text-slate-400">Admin</div>
          </div>
        </div>

        <nav className="p-2 flex-1 overflow-auto">
          <div className="mb-4">
            <div className="text-xs text-slate-400 mb-2 uppercase tracking-wide">Dashboard</div>
            <ul>
              <li className="my-2">
                <Link to="/" className="flex items-center gap-3 text-slate-700 px-2 py-1 rounded hover:bg-slate-50">
                  <div className="w-7 h-7 rounded bg-slate-50 border flex items-center justify-center text-slate-500 text-sm"><i className="fa-solid fa-gauge" /></div>
                  <span className="ml-2 text-sm">Dashboard</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="mb-4 border-t pt-4">
            <div className="text-xs text-slate-400 mb-2 uppercase tracking-wide">Front Office</div>

            <div>
              <button
                aria-expanded={frontOfficeOpen}
                onClick={() => setFrontOfficeOpen((s) => !s)}
                className="w-full flex items-center justify-between gap-3 text-slate-700 px-2 py-1 rounded hover:bg-slate-50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded bg-slate-50 border flex items-center justify-center text-slate-500 text-sm"><i className="fa-regular fa-building" /></div>
                  <span className="text-sm">Front Office</span>
                </div>
                <i className={`fa-solid fa-chevron-right text-slate-400 text-xs transition-transform ${frontOfficeOpen ? 'rotate-90' : ''}`} />
              </button>

              {frontOfficeOpen && (
                <ul className="mt-2 pl-8">
                  <li className="my-1">
                    <Link to="/front-office/visitors" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <span className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Visitors Log</span>
                    </Link>
                  </li>
                  <li className="my-1">
                    <Link to="/front-office/phone-calls" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <span className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Phone Calls</span>
                    </Link>
                  </li>
                  <li className="my-1">
                    <Link to="/front-office/half-day-notices" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <span className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Half Day Notices</span>
                    </Link>
                  </li>
                  <li className="my-1">
                    <Link to="/front-office/postal" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <span className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Postal</span>
                    </Link>
                  </li>
                  <li className="my-1">
                    <Link to="/front-office/admission-enquiries" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <span className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Admission Enquiries</span>
                    </Link>
                  </li>
                  <li className="my-1">
                    <Link to="/front-office/complaints" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <span className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Complaints</span>
                    </Link>
                  </li>
                  <li className="my-1">
                    <Link to="/front-office/setup" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <span className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Setup</span>
                    </Link>
                  </li>
                </ul>
              )}
            </div>
          </div>

          <div className="mb-4 border-t pt-4">
            <div className="text-xs text-slate-400 mb-2 uppercase tracking-wide">People</div>
            <ul>
              <li className="my-2">
                <Link to="/students" className="flex items-center gap-3 text-slate-700 px-2 py-1 rounded hover:bg-slate-50">
                  <div className="w-7 h-7 rounded bg-slate-50 border flex items-center justify-center text-slate-500 text-sm"><i className="fa-solid fa-user-graduate" /></div>
                  <span className="text-sm">Students</span>
                </Link>
              </li>
              <li className="my-2">
                <Link to="#" className="flex items-center gap-3 text-slate-700 px-2 py-1 rounded hover:bg-slate-50">
                  <div className="w-7 h-7 rounded bg-slate-50 border flex items-center justify-center text-slate-500 text-sm"><i className="fa-solid fa-user" /></div>
                  <span className="text-sm">Parents</span>
                </Link>
              </li>
              <li className="my-2">
                <Link to="/staff" className="flex items-center gap-3 text-slate-700 px-2 py-1 rounded hover:bg-slate-50">
                  <div className="w-7 h-7 rounded bg-slate-50 border flex items-center justify-center text-slate-500 text-sm"><i className="fa-solid fa-people-group" /></div>
                  <span className="text-sm">Staff</span>
                </Link>
              </li>
              <li className="my-2">
                <Link to="#" className="flex items-center gap-3 text-slate-700 px-2 py-2 rounded hover:bg-slate-50">
                  <div className="w-8 h-8 rounded bg-slate-50 border flex items-center justify-center text-slate-600"><i className="fa-solid fa-arrow-up-right-from-square" /></div>
                  <span>Promote Student</span>
                </Link>
              </li>
              <li className="my-2">
                <Link to="#" className="flex items-center gap-3 text-slate-700 px-2 py-2 rounded hover:bg-slate-50">
                  <div className="w-8 h-8 rounded bg-slate-50 border flex items-center justify-center text-slate-600"><i className="fa-solid fa-list-ol" /></div>
                  <span>Roll Numbers</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="mb-4 border-t pt-4">
            <div className="text-xs text-slate-400 mb-2 uppercase tracking-wide">Attendance</div>
            <ul>
              <li className="my-2">
                <Link to="#" className="flex items-center gap-3 text-slate-700 px-2 py-1 rounded hover:bg-slate-50">
                  <div className="w-7 h-7 rounded bg-slate-50 border flex items-center justify-center text-slate-500 text-sm"><i className="fa-regular fa-calendar-check" /></div>
                  <span className="text-sm">Student Attendance</span>
                </Link>
              </li>
              <li className="my-2">
                <Link to="#" className="flex items-center gap-3 text-slate-700 px-2 py-1 rounded hover:bg-slate-50">
                  <div className="w-7 h-7 rounded bg-slate-50 border flex items-center justify-center text-slate-500 text-sm"><i className="fa-solid fa-chart-column" /></div>
                  <span className="text-sm">Student Attendance Report</span>
                </Link>
              </li>
              <li className="my-2">
                <Link to="/front-office/half-day-notices" className="flex items-center gap-3 text-slate-700 px-2 py-1 rounded hover:bg-slate-50">
                  <div className="w-7 h-7 rounded bg-slate-50 border flex items-center justify-center text-slate-500 text-sm"><i className="fa-regular fa-circle-check" /></div>
                  <span className="text-sm">Half Day Notices</span>
                </Link>
              </li>
              <li className="my-2">
                <Link to="#" className="flex items-center gap-3 text-slate-700 px-2 py-1 rounded hover:bg-slate-50">
                  <div className="w-7 h-7 rounded bg-slate-50 border flex items-center justify-center text-slate-500 text-sm"><i className="fa-solid fa-user-check" /></div>
                  <span className="text-sm">Staff Attendance</span>
                </Link>
              </li>
              <li className="my-2">
                <Link to="#" className="flex items-center gap-3 text-slate-700 px-2 py-1 rounded hover:bg-slate-50">
                  <div className="w-7 h-7 rounded bg-slate-50 border flex items-center justify-center text-slate-500 text-sm"><i className="fa-regular fa-file-lines" /></div>
                  <span className="text-sm">Staff Attendance Report</span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className="absolute bottom-0 w-72 p-4 border-t">
          <div className="text-xs text-slate-400 mb-1">Signed in as</div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-slate-200 flex items-center justify-center">A</div>
            <div className="text-sm">{user?.name || 'Admin'}</div>
            <button onClick={logout} className="ml-auto px-2 py-1 border rounded text-sm">Logout</button>
          </div>
        </div>
      </aside>

      <main className="flex-1 p-6">
        <header className="mb-6 flex items-center justify-between">
          <div className="text-lg font-semibold">Dashboard</div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-slate-500">Academic Year : 2025-2026</div>
            <div className="w-8 h-8 rounded bg-slate-200 flex items-center justify-center">U</div>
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
