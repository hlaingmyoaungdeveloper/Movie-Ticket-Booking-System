import React, { createContext, useContext, useEffect, useId, useRef, useState } from 'react'

const paths = {
  film: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4m-4 8h4m10-8h4m-4 8h4"/></>,
  home: <><path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/></>,
  ticket: <><path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M15 7v2m0 3v1m0 3v1"/></>,
  seat: <><rect x="5" y="3" width="14" height="12" rx="3"/><path d="M3 12v6h18v-6M6 18v3m12-3v3"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  trash: <><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></>,
  qr: <><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4v4h-7z"/><path d="M21 14v1"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  alert: <><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v1"/></>,
  chevron: <path d="m9 6 6 6-6 6"/>,
  image: <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1"/><path d="m3 17 6-6 4 4 3-3 5 5"/></>,
}
export function Icon({ name, size = 20, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.film}</svg>
}
export function PageHeader({ title, description, children }) {
  return <header className="page-header"><div><h1>{title}</h1>{description && <p>{description}</p>}</div>{children && <div className="header-actions">{children}</div>}</header>
}
export function State({ loading, error, empty, onRetry, icon = 'film', children }) {
  if (loading) return <div className="state-panel" role="status"><span className="spinner" aria-hidden="true"/><h3>Loading…</h3></div>
  if (error) return <div className="state-panel" role="alert"><span className="state-icon error-icon"><Icon name="alert" size={28}/></span><h3>Could not load data</h3><p>{error}</p>{onRetry && <button className="btn secondary" onClick={onRetry}>Try again</button>}</div>
  if (empty) return <div className="state-panel"><span className="state-icon"><Icon name={icon} size={28}/></span><h3>{empty}</h3>{children}</div>
  return children
}
export function Badge({ value }) {
  const color = ['ACTIVE', 'AVAILABLE', 'CONFIRMED'].includes(value) ? 'success' : ['BOOKED', 'PENDING'].includes(value) ? 'warning' : 'neutral'
  return <span className={'badge '+color}><span/>{value || 'Unknown'}</span>
}
export function Poster({ movie, className = '' }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [movie?.imageUrl])
  return <div className={'poster '+className}>{movie?.imageUrl && !failed ? <img src={movie.imageUrl} alt={movie.movieName} loading="lazy" onError={() => setFailed(true)}/> : <Icon name="film" size={40}/>}</div>
}
export function Search({ value, onChange, placeholder = 'Search…' }) {
  return <label className="search"><Icon name="search" size={19}/><input type="search" aria-label={placeholder} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)}/></label>
}
export function Field({ label, children }) {
  return <label className="field"><span>{label}</span>{children}</label>
}
export function Modal({ title, onClose, children, wide = false }) {
  const ref = useRef(null)
  const titleId = useId()
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className={'modal '+(wide ? 'modal-wide' : '')} aria-labelledby={titleId} onCancel={e => {e.preventDefault(); onClose()}}><div className="modal-header"><h2 id={titleId}>{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><Icon name="close"/></button></div><div className="modal-body">{children}</div></dialog>
}
export function FormError({ error }) { return error ? <p className="form-error" role="alert">{error}</p> : null }
export function Confirm({ title, description, onClose, onConfirm, busy, error }) {
  return <Modal title={title} onClose={busy ? () => {} : onClose}><p className="muted">{description}</p><FormError error={error}/><div className="dialog-actions"><button className="btn secondary" onClick={onClose} disabled={busy}>Cancel</button><button className="btn danger" onClick={onConfirm} disabled={busy}>{busy ? 'Deleting…' : 'Delete'}</button></div></Modal>
}
const ToastContext = createContext(null)
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  function notify(message, error = false) {
    clearTimeout(timer.current)
    setToast({message, error})
    timer.current = setTimeout(() => setToast(null), 6000)
  }
  return <ToastContext.Provider value={notify}>{children}{toast && <div className={'toast '+(toast.error ? 'toast-error' : '')} role={toast.error ? 'alert' : 'status'}><Icon name={toast.error ? 'alert' : 'check'}/><span>{toast.message}</span><button className="icon-button" aria-label="Dismiss notification" onClick={() => setToast(null)}><Icon name="close" size={17}/></button></div>}</ToastContext.Provider>
}
export const useToast = () => useContext(ToastContext)
export function DataTable({ columns, rows, rowKey, pageSize = 10, caption }) {
  const [page, setPage] = useState(0)
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize))
  const current = Math.min(page, totalPages - 1)
  useEffect(() => { setPage(0) }, [rows])
  const start = current * pageSize
  return <section className="table-card"><div className="table-scroll" tabIndex={0} aria-label={caption}><table><caption className="sr-only">{caption}</caption><thead><tr><th scope="col" className="number-column">No.</th>{columns.map(c => <th scope="col" key={c.label}>{c.label}</th>)}</tr></thead><tbody>{rows.slice(start, start + pageSize).map((row, i) => <tr key={rowKey(row)}><td className="number-column">{start + i + 1}</td>{columns.map(c => <td key={c.label}>{c.render(row)}</td>)}</tr>)}</tbody></table></div><div className="table-footer"><span>Showing {rows.length ? start + 1 : 0}–{Math.min(start + pageSize, rows.length)} of {rows.length}</span><div className="pagination"><button className="btn secondary small" disabled={current === 0} onClick={() => setPage(current - 1)}>Previous</button><span>{current + 1} / {totalPages}</span><button className="btn secondary small" disabled={current === totalPages - 1} onClick={() => setPage(current + 1)}>Next</button></div></div></section>
}


