import React from 'react'

export default function FormField({ label, required, children, error, className = '' }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && <label className="form-label">{label}{required && <span style={{ color: 'var(--red)' }}> *</span>}</label>}
      {children}
      {error && <span style={{ fontSize: 11.5, color: 'var(--red)' }}>{error}</span>}
    </div>
  )
}

export function Input({ ...props }) {
  return <input className="form-input" {...props} />
}

export function Select({ options = [], ...props }) {
  return (
    <select className="form-input" {...props}>
      {options.map(opt => typeof opt === 'string'
        ? <option key={opt} value={opt}>{opt}</option>
        : <option key={opt.value} value={opt.value}>{opt.label}</option>
      )}
    </select>
  )
}

export function Textarea({ ...props }) {
  return <textarea className="form-input" style={{ resize: 'none', height: 80 }} {...props} />
}
