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

// Academic mocks
let classrooms = [
  { id: 1, name: 'Room 101', capacity: 30, note: 'Ground floor', status: 'active' },
  { id: 2, name: 'Room 102', capacity: 25, note: 'Near lab', status: 'active' },
  { id: 3, name: 'Room 201', capacity: 32, note: '2nd floor', status: 'inactive' },
  { id: 4, name: 'Room 202', capacity: 28, note: 'Science block', status: 'active' },
  { id: 5, name: 'Auditorium', capacity: 200, note: 'Main hall', status: 'active' }
]

let subjects = [
  { id: 1, name: 'Maths', code: 'MATH', type: 'Core', is_minor_subject: false, sort_order: 1, staff: [ { id: 1, name: 'Mr. Anderson', phone: '555-1234', designation: 'Teacher' } ] },
  { id: 2, name: 'English', code: 'ENG', type: 'Core', is_minor_subject: false, sort_order: 2, staff: [] },
  { id: 3, name: 'Science', code: 'SCI', type: 'Core', is_minor_subject: false, sort_order: 3, staff: [] }
]

let studyMaterials = [
  { id: 1, title: 'Chapter 1 - Algebra', class_id: 1 },
  { id: 2, title: 'Chapter 2 - Grammar', class_id: 2 }
]

let homeworks = [
  { id: 1, title: 'Homework 1', class_id: 1, due_date: '2026-01-05' }
]

let assignmentsMock = [
  { id: 1, title: 'Assignment 1', class_id: 1 }
]

let questionBankQuestions = [
  { id: 1, title: 'Sample Question 1', subject: 'Maths' }
]

let onlineExams = [
  { id: 1, title: 'Mid Term', class: 'Grade 1' }
]

let classTimetables: any[] = [
  {
    class_id: 1,
    class_name: 'Grade 1',
    days: [
      { day: 'Monday', periods: [ { time: '08:00-09:00', subject: 'Maths', teacher: 'Mr. Anderson', room: 'Room 101' }, { time: '09:00-10:00', subject: 'English', teacher: 'Ms. Patel', room: 'Room 102' }, { time: '10:15-11:00', subject: 'Science', teacher: 'Mr. Khan', room: 'Room 201' } ] },
      { day: 'Tuesday', periods: [ { time: '08:00-09:00', subject: 'English', teacher: 'Ms. Patel', room: 'Room 102' }, { time: '09:00-10:00', subject: 'Maths', teacher: 'Mr. Anderson', room: 'Room 101' } ] },
      { day: 'Wednesday', periods: [ { time: '08:00-09:00', subject: 'Science', teacher: 'Mr. Khan', room: 'Room 201' }, { time: '09:00-10:00', subject: 'Maths', teacher: 'Mr. Anderson', room: 'Room 101' } ] },
      { day: 'Thursday', periods: [ { time: '08:00-09:00', subject: 'English', teacher: 'Ms. Patel', room: 'Room 102' } ] },
      { day: 'Friday', periods: [ { time: '08:00-09:00', subject: 'Assembly', teacher: '-', room: 'Auditorium' } ] }
    ]
  }
]

let teacherTimetables: any[] = [
  {
    teacher_id: 1,
    teacher_name: 'Mr. Anderson',
    days: [
      { day: 'Monday', periods: [ { time: '08:00-09:00', class: 'Grade 1', subject: 'Maths', room: 'Room 101' }, { time: '09:00-10:00', class: 'Grade 2', subject: 'Maths', room: 'Room 102' } ] },
      { day: 'Tuesday', periods: [ { time: '09:00-10:00', class: 'Grade 1', subject: 'Maths', room: 'Room 101' } ] }
    ]
  }
]

let schoolTimetables: any[] = [
  {
    school_id: 1,
    school_name: 'Springfield High',
    days: [
      { day: 'Monday', periods: [ { time: '08:00-09:00', class: 'Grade 1 - Maths (Rm 101)' }, { time: '09:00-10:00', class: 'Grade 2 - English (Rm 102)' } ] },
      { day: 'Tuesday', periods: [ { time: '08:00-09:00', class: 'Grade 1 - English (Rm 102)' } ] }
    ]
  }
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

    // academic endpoints
    if (path === '/classrooms') {
      return { data: classrooms }
    }

    if (path === '/subjects') {
      return { data: subjects }
    }

    if (path === '/study-materials') {
      return { data: studyMaterials }
    }

    if (path === '/homework') {
      return { data: homeworks }
    }

    if (path === '/assignments') {
      return { data: assignmentsMock }
    }

    if (path === '/question-bank/questions') {
      return { data: questionBankQuestions }
    }

    if (path === '/online-exam/teacher/exams') {
      return { data: onlineExams }
    }

    if (path === '/timetable') {
      return { data: classTimetables }
    }

    if (path === '/timetable/teacher') {
      return { data: teacherTimetables }
    }

    if (path === '/timetable/school') {
      return { data: schoolTimetables }
    }

    if (path === '/fee-heads') {
      return { data: feeHeads }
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

    // create subject
    if (path === '/subjects') {
      const id = subjects.length ? Math.max(...subjects.map((s) => s.id)) + 1 : 1
      const s: any = {
        id,
        name: payload.name || '',
        code: payload.code || '',
        type: payload.type || '',
        is_minor_subject: !!payload.is_minor_subject,
        sort_order: payload.sort_order || (subjects.length + 1),
        staff: []
      }
      if (payload.staff_ids && Array.isArray(payload.staff_ids)) {
        s.staff = staff.filter((st) => payload.staff_ids.includes(st.id))
      }
      subjects.push(s)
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

    // classrooms update
    if (path.match(/^\/classrooms\/(\d+)/)) {
      const id = parseId(path)
      classrooms = classrooms.map((c) => (c.id === id ? { ...c, ...payload } : c))
      return { data: classrooms.find((c) => c.id === id) || null }
    }

    // subjects update
    if (path.match(/^\/subjects\/(\d+)/)) {
      const id = parseId(path)
      const existing = subjects.find((s) => s.id === id) || {}
      const updated: any = { ...existing, ...payload }
      if (payload && payload.staff_ids && Array.isArray(payload.staff_ids)) {
        updated.staff = staff.filter((st) => payload.staff_ids.includes(st.id))
        delete updated.staff_ids
      }
      subjects = subjects.map((s) => (s.id === id ? updated : s))
      return { data: subjects.find((s) => s.id === id) || null }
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

    if (path.match(/^\/classrooms\/(\d+)/)) {
      const id = parseId(path)
      classrooms = classrooms.filter((c) => c.id !== id)
      return { data: {} }
    }

    if (path.match(/^\/subjects\/(\d+)/)) {
      const id = parseId(path)
      subjects = subjects.filter((s) => s.id !== id)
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
