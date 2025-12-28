import React from 'react'

const MetricCard: React.FC<{ title: string; value: number | string; color: string; subtitle?: string }> = ({
  title,
  value,
  color,
  subtitle
}) => {
  return (
    <div className="bg-white rounded shadow p-4 flex items-start gap-4">
      <div className={`w-12 h-12 rounded flex items-center justify-center`} style={{ background: color }}>
        {/* placeholder icon */}
        <i className="fa-solid fa-chart-simple text-xl text-white" />
      </div>

      <div className="flex-1">
        <div className="flex items-baseline justify-between">
          <div>
            <div className="text-sm text-slate-500">{title}</div>
            <div className="text-2xl font-bold">{value}</div>
          </div>
        </div>
        {subtitle && <div className="text-xs text-slate-400 mt-2">{subtitle}</div>}
      </div>
    </div>
  )
}

export default MetricCard
