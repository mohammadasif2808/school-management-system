export type ClassFeePlan = {
  id: number
  academicYear: { id: number; name: string }
  className: string
  planName: string
  status: 'ACTIVE' | 'INACTIVE'
}

const plans: ClassFeePlan[] = []
for (let i = 1; i <= 14; i++) {
  plans.push({
    id: i,
    academicYear: { id: 1 + (i % 3), name: `202${i % 3}-202${(i % 3) + 1}` },
    className: `Class ${1 + (i % 6)}`,
    planName: `Monthly Plan ${i}`,
    status: i % 4 === 0 ? 'INACTIVE' : 'ACTIVE',
  })
}

export default plans
