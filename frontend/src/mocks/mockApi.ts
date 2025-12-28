type Res = { data: any }

const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms))

let currentUser = {
  id: 1,
  name: 'Admin User',
  email: 'admin@example.com',
  username: 'admin'
}

let token = 'mock-token-123'

let students = [
  { id: 1, name: 'John Doe', dob: '2008-05-12', gender: 'male', admission_no: 'ADM001', class_id: 1, contact: '555-0100' },
  { id: 2, name: 'Jane Smith', dob: '2009-08-21', gender: 'female', admission_no: 'ADM002', class_id: 2, contact: '555-0200' }
]

let classesMock = [
  { id: 1, name: 'Grade 1' },
  { id: 2, name: 'Grade 2' },
  { id: 3, name: 'Grade 3' }
]

let feeHeads = [
  { id: 1, name: 'Tuition' },
  { id: 2, name: 'Transport' },
  { id: 3, name: 'Library' }
]

let fees: any[] = []

let staff = [
  { id: 1, name: 'Mr. Anderson', phone: '555-1234', designation: 'Teacher' }
]

let results = [
  { id: 1, student_name: 'John Doe', exam: 'Mid Term', marks: 78, grade: 'B' },
  { id: 2, student_name: 'Jane Smith', exam: 'Mid Term', marks: 92, grade: 'A' }
]

let visitors = [
  { id: 1, name: 'Mr. John Visitor', purpose: 'Admission Enquiry', phone: '555-1010', visited_person: 'Admin', in_time: '2025-12-28 09:15', out_time: '', note: 'N/A' },
  { id: 2, name: 'Ms. Clara Guest', purpose: 'Complaint', phone: '555-2020', visited_person: 'Principal', in_time: '2025-12-27 14:30', out_time: '2025-12-27 15:00', note: 'Follow up needed' }
]

let phoneCalls = [
  { id: 1, name: 'Mr. John Caller', phone: '555-1010', date: '2025-12-28', type: 'Incoming', duration: '00:05:12', note: 'Inquiry about admissions' },
  { id: 2, name: 'Ms. Clara Caller', phone: '555-2020', date: '2025-12-27', type: 'Outgoing', duration: '00:12:34', note: 'Follow up call' }
]

let halfDayNotices = [
  { id: 1, date: '2025-12-28', class_id: 1, class_section: 'Grade 1 - A', student_name: 'John Doe', out_time: '12:30', reason: 'Medical appointment' }
]

let postals = [
  { id: 1, type: 'Dispatch', ref_no: 'P-001', title: 'Dispatch to Regional Office', date: '2025-12-28', link: '' },
  { id: 2, type: 'Receive', ref_no: 'P-002', title: 'Received from Supplier', date: '2025-12-27', link: '' }
]

let admissions = [
  { id: 1, ref: 'ENQ-001', name: 'Ali Khan', phone: '555-1000', source: 'Website', status: 'Open', next_follow_up: '2026-01-02', assigned_to: 'Admin' },
  { id: 2, ref: 'ENQ-002', name: 'Sara Noor', phone: '555-2000', source: 'Phone', status: 'Pending', next_follow_up: '2026-01-05', assigned_to: 'Counselor' }
]

let complaints = [
  { id: 1, ref: 'CMP-001', complainant: 'Adeel Khan', against: 'Teacher A', type: 'Academic', status: 'Open', description: 'Grievance about exam marking' },
  { id: 2, ref: 'CMP-002', complainant: 'Maya Ali', against: 'Student B', type: 'Behaviour', status: 'Pending', description: 'Classroom misbehavior' }
]

let categories = [
  { id: 1, group_key: 'Visitor Purpose', name: 'Admission Enquiry' },
  { id: 2, group_key: 'Visitor Purpose', name: 'Complaint' }
]

const parseId = (path: string) => {
  const m = path.match(/\/(\w+)\/(\d+)/)
  return m ? Number(m[2]) : null
}

const mockApi = {
  get: async (path: string, config?: any): Promise<Res> => {
    await delay()
    // dashboard
    if (path === '/dashboard/summary') {
      return { data: { students: students.length, teachers: staff.length, classes: 10 } }
    }

    if (path === '/auth/me') {
      return { data: currentUser }
    }

    if (path === '/students') {
      return { data: students }
    }

    if (path === '/classes') {
      return { data: classesMock }
    }

    if (path === '/fee-heads') {
      return { data: feeHeads }
    }

    if (path === '/fees') {
      return { data: fees }
    }

    if (path === '/results') {
      return { data: results }
    }

    if (path.match(/^\/students\/(\d+)/)) {
      const id = parseId(path)
      const s = students.find((x) => x.id === id) || null
      return { data: s }
    }

    if (path === '/staff') {
      return { data: staff }
    }
    if (path === '/results') {
      return { data: results }
    }

    if (path.match(/^\/results\/(\d+)/)) {
      const id = parseId(path)
      const r = results.find((x) => x.id === id) || null
      return { data: r }
    }
    if (path.match(/^\/staff\/(\d+)/)) {
      const id = parseId(path)
      const s = staff.find((x) => x.id === id) || null
      return { data: s }
    }

    if (path === '/results') {
      return { data: results }
    }

    if (path.match(/^\/results\/(\d+)/)) {
      const id = parseId(path)
      const r = results.find((x) => x.id === id) || null
      return { data: r }
    }

    if (path === '/visitors') {
      return { data: visitors }
    }

    if (path.match(/^\/visitors\/(\d+)/)) {
      const id = parseId(path)
      const v = visitors.find((x) => x.id === id) || null
      return { data: v }
    }

    if (path === '/phone-calls') {
      return { data: phoneCalls }
    }

    if (path.match(/^\/phone-calls\/(\d+)/)) {
      const id = parseId(path)
      const c = phoneCalls.find((x) => x.id === id) || null
      return { data: c }
    }

    if (path === '/half-day-notices') {
      return { data: halfDayNotices }
    }

    if (path.match(/^\/half-day-notices\/(\d+)/)) {
      const id = parseId(path)
      const h = halfDayNotices.find((x) => x.id === id) || null
      return { data: h }
    }

    if (path === '/postal') {
      return { data: postals }
    }

    if (path.match(/^\/postal\/(\d+)/)) {
      const id = parseId(path)
      const p = postals.find((x) => x.id === id) || null
      return { data: p }
    }

    if (path === '/admissions') {
      return { data: admissions }
    }

    if (path.match(/^\/admissions\/(\d+)/)) {
      const id = parseId(path)
      const a = admissions.find((x) => x.id === id) || null
      return { data: a }
    }

    if (path === '/complaints') {
      return { data: complaints }
    }

    if (path.match(/^\/complaints\/(\d+)/)) {
      const id = parseId(path)
      const c = complaints.find((x) => x.id === id) || null
      return { data: c }
    }

    if (path === '/categories') {
      return { data: categories }
    }

    if (path.match(/^\/categories\/(\d+)/)) {
      const id = parseId(path)
      const cat = categories.find((x) => x.id === id) || null
      return { data: cat }
    }

    return { data: null }
  },

  post: async (path: string, payload?: any): Promise<Res> => {
    await delay()
    if (path === '/auth/login' || path === '/login') {
      const { email, password } = payload || {}
      if ((email === 'admin@example.com' || email === 'admin') && password === 'password') {
        return { data: { token } }
      }
      const err: any = new Error('Invalid credentials')
      err.response = { data: { message: 'Invalid credentials' } }
      throw err
    }

    if (path === '/students') {
      const id = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1
      const s = { id, ...payload }
      students.push(s)
      return { data: s }
    }

    if (path === '/fees') {
      const id = fees.length ? Math.max(...fees.map((f) => f.id)) + 1 : 1
      const f = { id, ...payload, created_at: new Date().toISOString() }
      fees.push(f)
      return { data: f }
    }

    if (path === '/staff') {
      const id = staff.length ? Math.max(...staff.map((s) => s.id)) + 1 : 1
      const s = { id, ...payload }
      staff.push(s)
      return { data: s }
    }

    if (path === '/visitors') {
      const id = visitors.length ? Math.max(...visitors.map((v) => v.id)) + 1 : 1
      const v = { id, ...payload }
      visitors.push(v)
      return { data: v }
    }

    if (path === '/phone-calls') {
      const id = phoneCalls.length ? Math.max(...phoneCalls.map((v) => v.id)) + 1 : 1
      const c = { id, ...payload }
      phoneCalls.push(c)
      return { data: c }
    }

    if (path === '/half-day-notices') {
      const id = halfDayNotices.length ? Math.max(...halfDayNotices.map((v) => v.id)) + 1 : 1
      const h = { id, ...payload }
      halfDayNotices.push(h)
      return { data: h }
    }

    if (path === '/postal') {
      const id = postals.length ? Math.max(...postals.map((v) => v.id)) + 1 : 1
      const p = { id, ...payload }
      postals.push(p)
      return { data: p }
    }

    if (path === '/admissions') {
      const id = admissions.length ? Math.max(...admissions.map((v) => v.id)) + 1 : 1
      const a = { id, ...payload }
      admissions.push(a)
      return { data: a }
    }

    if (path === '/complaints') {
      const id = complaints.length ? Math.max(...complaints.map((v) => v.id)) + 1 : 1
      const c = { id, ...payload }
      complaints.push(c)
      return { data: c }
    }

    if (path === '/categories') {
      const id = categories.length ? Math.max(...categories.map((v) => v.id)) + 1 : 1
      const cat = { id, ...payload }
      categories.push(cat)
      return { data: cat }
    }
    return { data: null }
  },

  put: async (path: string, payload?: any): Promise<Res> => {
    await delay()
    if (path.match(/^\/students\/(\d+)/)) {
      const id = parseId(path)
      students = students.map((s) => (s.id === id ? { ...s, ...payload } : s))
      return { data: students.find((s) => s.id === id) || null }
    }

    if (path.match(/^\/staff\/(\d+)/)) {
      const id = parseId(path)
      staff = staff.map((s) => (s.id === id ? { ...s, ...payload } : s))
      return { data: staff.find((s) => s.id === id) || null }
    }

    if (path.match(/^\/visitors\/(\d+)/)) {
      const id = parseId(path)
      visitors = visitors.map((v) => (v.id === id ? { ...v, ...payload } : v))
      return { data: visitors.find((v) => v.id === id) || null }
    }

    if (path.match(/^\/visitors\/(\d+)/)) {
      const id = parseId(path)
      visitors = visitors.map((v) => (v.id === id ? { ...v, ...payload } : v))
      return { data: visitors.find((v) => v.id === id) || null }
    }

    if (path.match(/^\/visitors\/(\d+)/)) {
      const id = parseId(path)
      visitors = visitors.map((v) => (v.id === id ? { ...v, ...payload } : v))
      return { data: visitors.find((v) => v.id === id) || null }
    }

    if (path.match(/^\/visitors\/(\d+)/)) {
      const id = parseId(path)
      visitors = visitors.map((v) => (v.id === id ? { ...v, ...payload } : v))
      return { data: visitors.find((v) => v.id === id) || null }
    }

    if (path.match(/^\/phone-calls\/(\d+)/)) {
      const id = parseId(path)
      phoneCalls = phoneCalls.map((c) => (c.id === id ? { ...c, ...payload } : c))
      return { data: phoneCalls.find((c) => c.id === id) || null }
    }

    return { data: null }
  },

  delete: async (path: string): Promise<Res> => {
    await delay()
    if (path.match(/^\/students\/(\d+)/)) {
      const id = parseId(path)
      students = students.filter((s) => s.id !== id)
      return { data: {} }
    }

    if (path.match(/^\/staff\/(\d+)/)) {
      const id = parseId(path)
      staff = staff.filter((s) => s.id !== id)
      return { data: {} }
    }

    if (path.match(/^\/half-day-notices\/(\d+)/)) {
      const id = parseId(path)
      halfDayNotices = halfDayNotices.filter((h) => h.id !== id)
      return { data: {} }
    }

    if (path.match(/^\/postal\/(\d+)/)) {
      const id = parseId(path)
      postals = postals.filter((p) => p.id !== id)
      return { data: {} }
    }

    if (path.match(/^\/admissions\/(\d+)/)) {
      const id = parseId(path)
      admissions = admissions.filter((a) => a.id !== id)
      return { data: {} }
    }

    if (path.match(/^\/complaints\/(\d+)/)) {
      const id = parseId(path)
      complaints = complaints.filter((c) => c.id !== id)
      return { data: {} }
    }

    if (path.match(/^\/categories\/(\d+)/)) {
      const id = parseId(path)
      categories = categories.filter((c) => c.id !== id)
      return { data: {} }
    }

    return { data: {} }
  }
}

export default mockApi
