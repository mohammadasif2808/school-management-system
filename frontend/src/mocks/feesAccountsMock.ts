export type Account = {
  id: number
  student_id: number
  academicYear: { id: number; name: string }
  schoolClass: { id: number; name: string }
  opened_at: string
  is_active: boolean
}

const accounts: Account[] = []

// generate sample data
for (let i = 1; i <= 57; i++) {
  accounts.push({
    id: i,
    student_id: 1000 + i,
    academicYear: { id: 1 + (i % 3), name: `202${i % 3}-202${(i % 3) + 1}` },
    schoolClass: { id: 1 + (i % 6), name: `Class ${1 + (i % 6)}` },
    opened_at: new Date(2024, (i % 12), (i % 27) + 1).toISOString(),
    is_active: i % 4 !== 0,
  })
}

export default accounts
