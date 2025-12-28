import React from 'react'
import PageHeader from '../../components/PageHeader'

const AccountsIndex: React.FC = () => {
  return (
    <div className="p-6">
      <PageHeader title="Accounts" crumbs={[{ label: 'Dashboard', to: '/' }, { label: 'Accounts' }]} />

      <div className="bg-white rounded shadow p-4">
        <div className="text-center text-slate-500 py-8">Accounts listing and ledger summary placeholder.</div>
      </div>
    </div>
  )
}

export default AccountsIndex
