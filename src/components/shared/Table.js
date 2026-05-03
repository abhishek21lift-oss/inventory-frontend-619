import clsx from 'clsx';

export function Table({ columns, data, onRowClick, loading, emptyMessage = 'No data found' }) {
  if (loading) {
    return (
      <div className="py-12 text-center">
        <div className="text-[#5a6180] text-sm">Loading...</div>
      </div>
    );
  }
  if (!data?.length) {
    return (
      <div className="py-12 text-center">
        <div className="text-[#5a6180] text-sm">{emptyMessage}</div>
      </div>
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="th" style={col.width ? { width: col.width } : {}}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={row.id || i}
              className={clsx('table-row', onRowClick && 'cursor-pointer')}
              onClick={() => onRowClick?.(row)}
            >
              {columns.map((col) => (
                <td key={col.key} className="td" onClick={(e) => col.noClick && e.stopPropagation()}>
                  {col.render ? col.render(row[col.key], row) : row[col.key] ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pagination({ page, total, limit, onChange }) {
  const pages = Math.ceil(total / limit);
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-end gap-1.5 px-4 py-3 border-t border-[#2a3450]">
      <span className="text-xs text-[#5a6180] mr-2">
        {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total}
      </span>
      <button onClick={() => onChange(page - 1)} disabled={page === 1}
        className="w-7 h-7 rounded-lg border border-[#2a3450] text-[#8b92a8] text-xs flex items-center justify-center hover:bg-[#1e2538] disabled:opacity-40">‹</button>
      {Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map(p => (
        <button key={p} onClick={() => onChange(p)}
          className={clsx('w-7 h-7 rounded-lg text-xs', p === page ? 'bg-[#4f7fff] text-white' : 'border border-[#2a3450] text-[#8b92a8] hover:bg-[#1e2538]')}>
          {p}
        </button>
      ))}
      <button onClick={() => onChange(page + 1)} disabled={page === pages}
        className="w-7 h-7 rounded-lg border border-[#2a3450] text-[#8b92a8] text-xs flex items-center justify-center hover:bg-[#1e2538] disabled:opacity-40">›</button>
    </div>
  );
}
