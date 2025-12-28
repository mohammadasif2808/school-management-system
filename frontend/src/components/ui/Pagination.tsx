import React from 'react'

type Props = {
  total: number
  pageSize: number
  currentPage: number
  onPageChange: (p: number) => void
  onPageSizeChange?: (s: number) => void
}

const Pagination: React.FC<Props> = ({ total, pageSize, currentPage, onPageChange, onPageSizeChange }) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-between mt-4">
      <div className="flex items-center gap-2">
        <button
          className="px-2 py-1 border rounded"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        {pages.slice(0, 10).map((p) => (
          <button
            key={p}
            className={`px-3 py-1 rounded ${p === currentPage ? 'bg-indigo-600 text-white' : 'border'}`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}
        <button
          className="px-2 py-1 border rounded"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      {onPageSizeChange && (
        <div>
          <label className="text-sm mr-2">Per page</label>
          <select
            className="p-1 border rounded"
            value={String(pageSize)}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
      )}
    </div>
  )
}

export default Pagination
