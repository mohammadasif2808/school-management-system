export type FeeHead = {
  id: number
  code: string
  name: string
  attributes: string
  system: boolean
  status: 'ACTIVE' | 'INACTIVE'
}

const feeHeads: FeeHead[] = []

for (let i = 1; i <= 28; i++) {
  feeHeads.push({
    id: i,
    code: `FH-${1000 + i}`,
    name: `Fee Head ${i}`,
    attributes: i % 2 === 0 ? 'Recurring' : 'One-time',
    system: i % 5 === 0,
    status: i % 3 === 0 ? 'INACTIVE' : 'ACTIVE',
  })
}

export default feeHeads
