import React from 'react'

const FinancialCard: React.FC<{ title: string; amount: string }> = ({ title, amount }) => {
  return (
    <div className="bg-white rounded shadow p-4">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="text-2xl font-bold mt-2">{amount}</div>
    </div>
  )
}

export default FinancialCard
