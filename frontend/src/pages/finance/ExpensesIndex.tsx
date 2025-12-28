import React from 'react'
import PageHeader from '../../components/PageHeader'

const ExpensesIndex: React.FC = () => {
  return (
    <div className="p-6">
      <PageHeader title="Expenses" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Expenses' }]} />

      <div className="bg-white rounded shadow p-4">
        <div className="text-center text-slate-500 py-8">Expenses listing placeholder. Add new expense button and filters.</div>
      </div>
    </div>
  )
}

export default ExpensesIndex
