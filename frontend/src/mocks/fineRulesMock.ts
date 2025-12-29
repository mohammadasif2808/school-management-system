export type FineRule = {
  id: number
  name: string
  description?: string
  penalty_amount: number
  status: 'ACTIVE' | 'INACTIVE'
}

const fineRules: FineRule[] = []
for (let i = 1; i <= 8; i++) {
  fineRules.push({
    id: i,
    name: `Fine Rule ${i}`,
    description: `Penalty for late payment - ${i} days`,
    penalty_amount: i * 10,
    status: i % 3 === 0 ? 'INACTIVE' : 'ACTIVE',
  })
}

export default fineRules
