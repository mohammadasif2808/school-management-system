import React from 'react'

const Dashboard: React.FC = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">Students</div>
        <div className="p-4 bg-white rounded shadow">Teachers</div>
        <div className="p-4 bg-white rounded shadow">Classes</div>
      </div>
    </div>
  )
}

export default Dashboard
