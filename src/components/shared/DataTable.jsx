import React from 'react'

export default function DataTable({ columns, data, onRowClick, emptyMessage = 'No data found' }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>{columns.map(col => (
          <th key={col.key} className="table-head" style={{ width: col.width }}>{col.label}</th>
        ))}</tr>
      </thead>
      <tbody>
        {data.length === 0 ? (
          <tr><td colSpan={columns.length} style={{ padding: 40, textAlign: 'center', color: 'var(--text3)' }}>{emptyMessage}</td></tr>
        ) : data.map((row, i) => (
          <tr key={row.id || i} className="table-row" onClick={() => onRowClick?.(row)}>
            {columns.map(col => (
              <td key={col.key} className="table-cell">{col.render ? col.render(row[col.key], row) : row[col.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
