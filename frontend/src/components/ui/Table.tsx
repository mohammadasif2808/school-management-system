import React from 'react'

type Col<T> = { key: keyof T | string; title: string; render?: (row: T, idx?: number) => React.ReactNode }

type Props<T> = {
  columns: Array<Col<T>>
  data: T[]
  className?: string
  emptyText?: string
}

function Table<T extends Record<string, any>>({ columns, data, className = '', emptyText = 'No data available in table' }: Props<T>) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="min-w-full text-left">
        <thead className="bg-slate-50">
          <tr>
            {columns.map((c, i) => (
              <th key={i} className="px-4 py-3 text-sm text-slate-600">{c.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-8 text-center text-slate-500">{emptyText}</td>
            </tr>
          ) : (
            data.map((row: any, idx) => (
              <tr key={row.id ?? idx} className="border-t">
                {columns.map((c, i) => (
                  <td key={i} className="px-4 py-3 text-sm">{c.render ? c.render(row, idx) : row[c.key as string]}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table
