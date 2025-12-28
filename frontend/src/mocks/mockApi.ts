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
  { id: 1, name: 'John Doe', dob: '2008-05-12', gender: 'male' },
  { id: 2, name: 'Jane Smith', dob: '2009-08-21', gender: 'female' }
]

let staff = [
  { id: 1, name: 'Mr. Anderson', phone: '555-1234', designation: 'Teacher' }
]

let results = [
  { id: 1, student_name: 'John Doe', exam: 'Mid Term', marks: 78, grade: 'B' },
  { id: 2, student_name: 'Jane Smith', exam: 'Mid Term', marks: 92, grade: 'A' }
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

    if (path === '/staff') {
      const id = staff.length ? Math.max(...staff.map((s) => s.id)) + 1 : 1
      const s = { id, ...payload }
      staff.push(s)
      return { data: s }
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

    return { data: {} }
  }
}

export default mockApi
