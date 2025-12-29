import React, { useState, useRef, useEffect } from 'react'
import { Outlet, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Icon from './Icon'

const MainLayout: React.FC = () => {
  const { user, logout } = useAuth()
  const [frontOfficeOpen, setFrontOfficeOpen] = useState(false)
  const [feesOpen, setFeesOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [timeTableOpen, setTimeTableOpen] = useState(false)
  const [collapsed, setCollapsed] = useState<boolean>(() => localStorage.getItem('sidebar-collapsed') === 'true')
  const profileRef = useRef<HTMLDivElement | null>(null)
  const feesRef = useRef<HTMLDivElement | null>(null)
  const timeTableRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  // close fees dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (feesRef.current && !feesRef.current.contains(e.target as Node)) {
        setFeesOpen(false)
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  // close timetable dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (timeTableRef.current && !timeTableRef.current.contains(e.target as Node)) {
        setTimeTableOpen(false)
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  const toggleCollapsed = () => {
    setCollapsed((c) => {
      const next = !c
      localStorage.setItem('sidebar-collapsed', String(next))
      return next
    })
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className={`bg-white border-r flex flex-col h-screen transition-all duration-200 ${collapsed ? 'w-16' : 'w-56'}`}>
        <div className="px-3 py-3 flex items-center gap-2 border-b">
          <div className={`w-8 h-8 rounded-sm bg-indigo-600 flex items-center justify-center text-white font-bold ${collapsed ? 'mx-auto' : ''}`}>SF</div>
          <div className={`flex-1 ${collapsed ? 'hidden' : ''}`}>
            <div className="text-sm font-semibold">School Name</div>
            <div className="text-xs text-slate-400">Admin</div>
          </div>
          <button onClick={toggleCollapsed} className="p-1 text-slate-500">
            <Icon name="chevRight" className={`w-4 h-4 ${collapsed ? '' : 'rotate-180'}`} />
          </button>
        </div>

        <nav className="p-2 flex-1 overflow-y-auto space-y-4">
          <div>
            <div className="text-xs text-slate-400 mb-2 uppercase tracking-wide">Dashboard</div>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className={`w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm ${collapsed ? 'mx-auto' : ''}`}><Icon name="gauge" className="w-4 h-4" /></div>
                  <span className={`ml-1 text-sm ${collapsed ? 'hidden' : ''}`}>Dashboard</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs text-slate-400 mb-3 uppercase tracking-wide">Front Office</div>

            <div>
              <button
                aria-expanded={frontOfficeOpen}
                onClick={() => setFrontOfficeOpen((s) => !s)}
                className="w-full flex items-center justify-between gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50"
              >
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm ${collapsed ? 'mx-auto' : ''}`}><Icon name="building" className="w-4 h-4" /></div>
                  <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Front Office</span>
                </div>
                <Icon name="chevRight" className={`w-3 h-3 text-slate-400 transition-transform ${frontOfficeOpen ? 'rotate-90' : ''}`} />
              </button>

              {frontOfficeOpen && !collapsed && (
                <ul className="mt-2 pl-8 space-y-1">
                  <li>
                    <Link to="/front-office/visitors" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <div className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Visitors Log</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/front-office/phone-calls" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <div className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Phone Calls</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/front-office/half-day-notices" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <div className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Half Day Notices</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/front-office/postal" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <div className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Postal</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/front-office/admission-enquiries" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <div className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Admission Enquiries</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/front-office/complaints" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <div className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Complaints</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/front-office/setup" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                      <div className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                      <span>Setup</span>
                    </Link>
                  </li>
                </ul>
              )}

              {frontOfficeOpen && collapsed && (
                <div className="absolute left-16 top-20 bg-white shadow rounded p-2 z-50">
                  <ul className="space-y-1">
                    <li><Link to="/front-office/visitors" className="block px-3 py-1 text-sm">Visitors Log</Link></li>
                    <li><Link to="/front-office/phone-calls" className="block px-3 py-1 text-sm">Phone Calls</Link></li>
                    <li><Link to="/front-office/half-day-notices" className="block px-3 py-1 text-sm">Half Day Notices</Link></li>
                    <li><Link to="/front-office/postal" className="block px-3 py-1 text-sm">Postal</Link></li>
                    <li><Link to="/front-office/admission-enquiries" className="block px-3 py-1 text-sm">Admission Enquiries</Link></li>
                    <li><Link to="/front-office/complaints" className="block px-3 py-1 text-sm">Complaints</Link></li>
                    <li><Link to="/front-office/setup" className="block px-3 py-1 text-sm">Setup</Link></li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="text-xs text-slate-400 mb-3 uppercase tracking-wide">People</div>
            <ul className="space-y-2">
              <li>
                <Link to="/students" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className={`w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 ${collapsed ? 'mx-auto' : ''}`}><Icon name="userGraduate" className="w-4 h-4" /></div>
                  <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Students</span>
                </Link>
              </li>
              <li>
                <Link to="/parents" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600"><Icon name="user" className="w-4 h-4" /></div>
                  <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Parents</span>
                </Link>
              </li>
              <li>
                <Link to="/staff" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600"><Icon name="people" className="w-4 h-4" /></div>
                  <span className="text-sm">Staff</span>
                </Link>
              </li>
              <li>
                <Link to="/promote-students" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600"><Icon name="external" className="w-4 h-4" /></div>
                  <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Promote Student</span>
                </Link>
              </li>
              <li>
                <Link to="/roll-numbers" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600"><Icon name="list" className="w-4 h-4" /></div>
                  <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Roll Numbers</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs text-slate-400 mb-2 uppercase tracking-wide">Attendance</div>
            <ul className="space-y-2">
              <li>
                <Link to="/attendance/report" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className={`w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm ${collapsed ? 'mx-auto' : ''}`}><Icon name="calendar" className="w-4 h-4" /></div>
                  <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Student Attendance</span>
                </Link>
              </li>
              <li>
                <Link to="#" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="gauge" className="w-4 h-4" /></div>
                  <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Student Attendance Report</span>
                </Link>
              </li>
              <li>
                <Link to="/front-office/half-day-notices" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="checkCircle" className="w-4 h-4" /></div>
                  <span className="text-sm">Half Day Notices</span>
                </Link>
              </li>
              <li>
                <Link to="#" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="user" className="w-4 h-4" /></div>
                  <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Staff Attendance</span>
                </Link>
              </li>
              <li>
                <Link to="#" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                  <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="list" className="w-4 h-4" /></div>
                  <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Staff Attendance Report</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs text-slate-400 mb-3 uppercase tracking-wide">Finance & Accounts</div>

            {!collapsed && (
              <div ref={feesRef}>
                <button
                  aria-expanded={feesOpen}
                  onClick={() => setFeesOpen((s) => !s)}
                  className="w-full flex items-center justify-between gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="money" className="w-4 h-4" /></div>
                    <span className="text-sm">Fees Maker</span>
                  </div>
                  <Icon name="chevRight" className={`w-4 h-4 text-slate-400 transition-transform ${feesOpen ? 'rotate-90' : ''}`} />
                </button>

                {feesOpen && !collapsed && (
                  <ul className="mt-2 pl-6 space-y-1">
                    <li>
                      <Link to="/fees/fee-heads" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                        <div className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                        <span>fee-heads</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/fees/class-fee-plans" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                        <div className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                        <span>Class Fee Plans</span>
                      </Link>
                    </li>
                    <li>
                      <Link to="/fees/fine-rules" className="flex items-center gap-2 text-slate-600 text-sm px-2 py-1 rounded hover:bg-slate-50">
                        <div className="w-2 h-2 rounded-full bg-slate-300 inline-block mr-2" />
                        <span>Fee Fine Rules</span>
                      </Link>
                    </li>
                  </ul>
                )}

                <ul className="mt-3 space-y-1">
                  <li>
                    <Link to="/accounts" className="flex items-center justify-between gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="book" className="w-4 h-4" /></div>
                        <span className="text-sm">Accounts</span>
                      </div>
                      <Icon name="chevRight" className="w-4 h-4 text-slate-400" />
                    </Link>
                  </li>

                  <li>
                    <Link to="/expenses" className="flex items-center justify-between gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="flag" className="w-4 h-4" /></div>
                        <span className="text-sm">Expenses</span>
                      </div>
                      <Icon name="chevRight" className="w-4 h-4 text-slate-400" />
                    </Link>
                  </li>

                  <li>
                    <Link to="/fees/report" className="flex items-center justify-between gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="download" className="w-4 h-4" /></div>
                        <span className="text-sm">Fees Report</span>
                      </div>
                      <Icon name="chevRight" className="w-4 h-4 text-slate-400" />
                    </Link>
                  </li>

                  <li>
                    <Link to="/fees/collect" className="flex items-center justify-between gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="checkCircle" className="w-4 h-4" /></div>
                        <span className="text-sm">Fees Collection</span>
                      </div>
                      <Icon name="chevRight" className="w-4 h-4 text-slate-400" />
                    </Link>
                  </li>
                </ul>
              </div>
            )}

            {collapsed && (
              <div className="absolute left-16 top-20 bg-white shadow rounded p-2 z-50">
                <ul className="space-y-1">
                  <li><Link to="/fees" className="block px-3 py-1 text-sm">Fees Maker</Link></li>
                  <li><Link to="/accounts" className="block px-3 py-1 text-sm">Accounts</Link></li>
                  <li><Link to="/expenses" className="block px-3 py-1 text-sm">Expenses</Link></li>
                  <li><Link to="/fees/report" className="block px-3 py-1 text-sm">Fees Report</Link></li>
                  <li><Link to="/fees/collect" className="block px-3 py-1 text-sm">Fees Collection</Link></li>
                </ul>
              </div>
            )}
          </div>

          <div>
            <div className="text-xs text-slate-400 mb-3 uppercase tracking-wide">Academic</div>

              <div ref={timeTableRef}>
                <ul className="space-y-2">
                  <li>
                    <Link to="/classrooms" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className={`w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 ${collapsed ? 'mx-auto' : ''}`}><Icon name="building" className="w-4 h-4" /></div>
                      <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Class Room</span>
                    </Link>
                  </li>

                  <li>
                    <Link to="/subjects" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="book" className="w-4 h-4" /></div>
                      <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Subject</span>
                    </Link>
                  </li>

                  <li>
                    <Link to="/classes" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="list" className="w-4 h-4" /></div>
                      <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Classes</span>
                    </Link>
                  </li>

                  <li>
                    <div>
                      <button
                        aria-expanded={timeTableOpen}
                        onClick={() => setTimeTableOpen((s) => !s)}
                        className="w-full flex items-center justify-between gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="calendar" className="w-4 h-4" /></div>
                          <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Time Table</span>
                        </div>
                        <Icon name="chevRight" className={`w-4 h-4 text-slate-400 transition-transform ${timeTableOpen ? 'rotate-90' : ''}`} />
                      </button>

                      {timeTableOpen && !collapsed && (
                        <ul className="mt-2 pl-6 space-y-1">
                          <li><Link to="/timetable" className="block px-3 py-1 text-sm">Class Time Table</Link></li>
                          <li><Link to="/timetable/teacher" className="block px-3 py-1 text-sm">Teacher Time Table</Link></li>
                          <li><Link to="/timetable/school" className="block px-3 py-1 text-sm">School Time Table</Link></li>
                        </ul>
                      )}

                      {timeTableOpen && collapsed && (
                        <div className="absolute left-16 top-20 bg-white shadow rounded p-2 z-50">
                          <ul className="space-y-1">
                            <li><Link to="/timetable" className="block px-3 py-1 text-sm">Class Time Table</Link></li>
                            <li><Link to="/timetable/teacher" className="block px-3 py-1 text-sm">Teacher Time Table</Link></li>
                            <li><Link to="/timetable/school" className="block px-3 py-1 text-sm">School Time Table</Link></li>
                          </ul>
                        </div>
                      )}
                    </div>
                  </li>

                  <li>
                    <Link to="/study-materials" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="book" className="w-4 h-4" /></div>
                      <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Study Material</span>
                    </Link>
                  </li>

                  <li>
                    <Link to="/homework" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="list" className="w-4 h-4" /></div>
                      <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Homework</span>
                    </Link>
                  </li>

                  <li>
                    <Link to="/assignments" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="list" className="w-4 h-4" /></div>
                      <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Assignments</span>
                    </Link>
                  </li>

                  <li>
                    <Link to="/question-bank/questions" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="list" className="w-4 h-4" /></div>
                      <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Question Bank</span>
                    </Link>
                  </li>

                  <li>
                    <Link to="/online-exam/teacher/exams" className="flex items-center gap-2 text-slate-700 px-2 py-1.5 rounded hover:bg-slate-50">
                      <div className="w-8 h-8 rounded-sm bg-slate-50 border flex items-center justify-center text-indigo-600 text-sm"><Icon name="book" className="w-4 h-4" /></div>
                      <span className={`text-sm ${collapsed ? 'hidden' : ''}`}>Online Exam</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        <header className="mb-6 flex items-center justify-between relative">
          <div className="text-lg font-semibold">Dashboard</div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-slate-500">Academic Year : 2025-2026</div>

            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen((s) => !s)}
                className="w-8 h-8 rounded-full overflow-hidden border bg-white flex items-center justify-center"
                aria-label="Open profile menu"
              >
                <div className="w-8 h-8 bg-slate-200 flex items-center justify-center text-sm">{user?.name?.[0] || 'U'}</div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded shadow-lg p-3 text-sm z-50">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded bg-slate-200 flex items-center justify-center">{user?.name?.[0] || 'U'}</div>
                    <div>
                      <div className="font-semibold">{user?.name || 'Super Admin'}</div>
                      <div className="text-xs text-slate-400">{user?.email || ''}</div>
                    </div>
                  </div>

                  <div className="border-t pt-2">
                    <button className="w-full text-left px-2 py-1 rounded hover:bg-slate-50">My Profile</button>
                    <button onClick={logout} className="w-full text-left px-2 py-1 rounded hover:bg-slate-50">Logout</button>
                  </div>
                </div>
              )}
            </div>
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
