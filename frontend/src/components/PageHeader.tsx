import React from 'react'
import Icon from './Icon'

type Crumb = { label: string; to?: string }

const PageHeader: React.FC<{ title: string; crumbs?: Crumb[]; right?: React.ReactNode }> = ({ title, crumbs = [], right }) => {
  return (
    <div className="mb-6 flex items-start justify-between">
      <div>
        <div className="text-2xl font-semibold">{title}</div>
        {crumbs.length > 0 && (
          <div className="text-sm text-slate-400 mt-1">
            {crumbs.map((c, i) => (
              <span key={i}>
                {c.to ? <a href={c.to} className="hover:underline">{c.label}</a> : <span>{c.label}</span>}
                {i < crumbs.length - 1 && <span className="mx-2">/</span>}
              </span>
            ))}
          </div>
        )}
      </div>

      {right && <div>{right}</div>}
    </div>
  )
}

export default PageHeader
