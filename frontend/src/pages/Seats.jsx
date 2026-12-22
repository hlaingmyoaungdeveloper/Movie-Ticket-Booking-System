import React, { useMemo, useState } from 'react'
import { seatApi, seatTypeApi } from '../api'
import { errorMessage, getAllPages, useData } from '../data'
import { Badge, Confirm, DataTable, Field, FormError, Icon, Modal, PageHeader, Search, State, useToast } from '../components/UI'

const loadSeats = () => getAllPages(seatApi)
const loadTypes = () => getAllPages(seatTypeApi)
const initial = { seatCode: '', seatTypeId: '', status: 'AVAILABLE' }
export default function Seats() {
  const {data: seats, loading, error, reload} = useData(loadSeats, 'Could not load seats.')
  const types = useData(loadTypes, 'Could not load seat types.')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('ALL')
  const [adding, setAdding] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [form, setForm] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState(null)
  const toast = useToast()
  const name = s => s.seatTypeName || types.data.find(t => t.seatTypeId === s.seatTypeId)?.seatTypeName || 'Unknown'
  const rows = useMemo(() => seats.filter(s => (status === 'ALL' || s.status === status) && (s.seatCode+' '+(s.seatTypeName || '')).toLowerCase().includes(search.toLowerCase())), [seats, search, status])
  async function submit(e) {
    e.preventDefault(); setBusy(true); setFormError(null)
    try {
      await seatApi.create({...form, seatTypeId: parseInt(form.seatTypeId)})
      toast('Seat added successfully.'); setAdding(false); reload()
    } catch (err) { setFormError(errorMessage(err, 'Failed to add seat.')) }
    finally { setBusy(false) }
  }
  async function remove() {
    setBusy(true); setFormError(null)
    try { await seatApi.delete(deleting.seatId); toast('Seat deleted.'); setDeleting(null); reload() }
    catch (err) { setFormError(errorMessage(err, 'Failed to delete seat.')) }
    finally { setBusy(false) }
  }
  const columns = [{label:'Seat code', render:s => <div className="table-identity"><span className="table-icon"><Icon name="seat"/></span><strong>{s.seatCode}</strong></div>},{label:'Seat type',render:name},{label:'Status',render:s => <Badge value={s.status}/>},{label:'Actions',render:s => <button className="icon-button danger-text" aria-label={'Delete seat '+s.seatCode} onClick={() => {setDeleting(s); setFormError(null)}}><Icon name="trash"/></button>}]
  return <><PageHeader title="Seat management" description="View, add and remove cinema seats."><button className="btn primary" onClick={() => {setForm(initial); setFormError(null); setAdding(true)}}><Icon name="plus"/>Add seat</button></PageHeader><div className="toolbar"><Search value={search} onChange={setSearch} placeholder="Search seats…"/><select aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}><option value="ALL">All statuses</option><option value="AVAILABLE">Available</option><option value="BOOKED">Booked</option></select><span className="result-count">{!loading && !error ? rows.length+' seats' : ''}</span></div><State loading={loading} error={error} onRetry={reload} empty={!rows.length && 'No seats found'} icon="seat"><DataTable caption="Seats" columns={columns} rows={rows} rowKey={s => s.seatId}/></State>
  {adding && <Modal title="Add new seat" onClose={busy ? () => {} : () => setAdding(false)}><form className="form-stack" onSubmit={submit}><Field label="Seat code"><input required placeholder="e.g. A1" value={form.seatCode} onChange={e => setForm({...form, seatCode:e.target.value})}/></Field><Field label="Seat type"><select required value={form.seatTypeId} onChange={e => setForm({...form, seatTypeId:e.target.value})}><option value="">{types.loading ? 'Loading types…' : 'Select seat type'}</option>{types.data.map(t => <option key={t.seatTypeId} value={t.seatTypeId}>{t.seatTypeName}</option>)}</select></Field>{types.error && <div className="form-error">{types.error} <button type="button" className="text-link" onClick={types.reload}>Retry</button></div>}<Field label="Status"><select value={form.status} onChange={e => setForm({...form, status:e.target.value})}><option value="AVAILABLE">Available</option><option value="BOOKED">Booked</option></select></Field><FormError error={formError}/><div className="dialog-actions"><button type="button" className="btn secondary" disabled={busy} onClick={() => setAdding(false)}>Cancel</button><button className="btn primary" disabled={busy || types.loading}>{busy ? 'Adding…' : 'Add seat'}</button></div></form></Modal>}
  {deleting && <Confirm title="Delete seat?" description={'Seat '+deleting.seatCode+' will be deleted.'} onClose={() => setDeleting(null)} onConfirm={remove} busy={busy} error={formError}/>}</>
}

