import React from 'react'

type Col<T> = { key: keyof T | string; title: string; render?: (row: T) => React.ReactNode }

type Props<T> = {
  columns: Array<Col<T>>
  data: T[]
}

function Table<T extends Record<string, any>>({ columns, data }: Props<T>) {
  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="min-w-full text-left">
        <thead className="bg-slate-100">
          <tr>
            {columns.map((c, i) => (
              <th key={i} className="px-4 py-2">{c.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row: any, idx) => (
            <tr key={idx} className="border-t">
              {columns.map((c, i) => (
                <td key={i} className="px-4 py-2">{c.render ? c.render(row) : row[c.key as string]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table
