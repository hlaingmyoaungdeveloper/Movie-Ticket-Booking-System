import React, { lazy, Suspense, useMemo, useState } from 'react'
import { bookingApi, showApi } from '../api'
import { dateTime, errorMessage, getAllPages, money, useData } from '../data'
import { Confirm, DataTable, Icon, PageHeader, Search, State, useToast } from '../components/UI'
import BookingCard from '../components/BookingCard'

import { Link } from 'react-router-dom'

const QRScanner = lazy(() => import('../components/QRScanner'))
const loadBookings = () => getAllPages(bookingApi)
const loadShows = () => getAllPages(showApi)
export default function Bookings({ management = false }) {
  const {data:bookings, loading, error, reload} = useData(loadBookings, 'Could not load bookings. Please try again.')
  const {data:shows, error:showError, reload:reloadShows} = useData(loadShows, 'Could not load movie information for bookings.')
  const [search, setSearch] = useState('')
  const [scanner, setScanner] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState(null)
  const toast = useToast()
  const viewQR = id => window.open(bookingApi.getQRCode(id), '_blank', 'noopener,noreferrer')
  const showById = useMemo(() => new Map(shows.map(show => [show.showId, show])), [shows])
  const rows = useMemo(() => bookings.filter(b => [b.bookingId, b.customerName, showById.get(b.showId)?.movie?.movieName].some(v => String(v || '').toLowerCase().includes(search.toLowerCase()))), [bookings, search, showById])
  const askDelete = booking => { setDeleting(booking); setFormError(null) }
  async function remove() {
    setBusy(true); setFormError(null)
    try { await bookingApi.delete(deleting.bookingId); toast('Booking deleted successfully.'); setDeleting(null); reload() }
    catch (err) { setFormError(errorMessage(err, 'Unable to delete booking.')) }
    finally { setBusy(false) }
  }
  async function verify(qrData) {
    setScanner(false); setScanning(true)
    try { await bookingApi.checkBooking({qrCode: qrData}); toast('Booking verified successfully.'); reload() }
    catch (err) { toast(errorMessage(err, 'Unable to verify booking.'), true) }
    finally { setScanning(false) }
  }
  const columns = [{label:'Booking',render:b => <strong>#{b.bookingId}</strong>},{label:'Customer',render:b => b.customerName},{label:'Movie',render:b => showById.get(b.showId)?.movie?.movieName || '—'},{label:'Seats',render:b => Array.from(b.seatIds || []).join(', ') || '—'},{label:'Total',render:b => money(b.totalPrice)},{label:'Booked',render:b => dateTime(b.bookingTime)},{label:'Actions',render:b => <div className="table-actions">{b.qrCode && <button className="icon-button" aria-label={'View QR for booking '+b.bookingId} onClick={() => viewQR(b.bookingId)}><Icon name="qr"/></button>}<button className="icon-button danger-text" aria-label={'Delete booking '+b.bookingId} onClick={() => askDelete(b)}><Icon name="trash"/></button></div>}]
  return <><PageHeader title={management ? 'Booking management' : 'Booking history'} description={management ? 'View bookings, access QR tickets and verify admission.' : 'View booking details and access your QR tickets.'}><button className="btn primary" disabled={scanning} onClick={() => setScanner(true)}><Icon name="qr"/>{scanning ? 'Verifying…' : 'Scan QR'}</button></PageHeader><div className="toolbar"><Search value={search} onChange={setSearch} placeholder="Search bookings…"/><span className="result-count">{!loading && !error ? rows.length+' bookings' : ''}</span></div>{showError && <p className="form-error" role="alert">{showError} <button className="text-link" onClick={reloadShows}>Retry</button></p>}
  <State loading={loading} error={error} onRetry={reload} icon="ticket" empty={!rows.length && 'No bookings found'}>{rows.length === 0 ? <Link className="btn secondary" to="/shows">Browse showtimes</Link> : management ? <DataTable caption="Bookings" columns={columns} rows={rows} rowKey={b => b.bookingId}/> : <div className="list-stack">{rows.map(booking => <BookingCard key={booking.bookingId} booking={booking} show={showById.get(booking.showId)} onViewQR={viewQR} onDelete={askDelete}/>)}</div>}</State>
  {scanner && <Suspense fallback={<div className="scanner-loading" role="status"><span className="spinner"/>Opening scanner…</div>}><QRScanner onScanComplete={verify} onClose={() => setScanner(false)}/></Suspense>}
  {deleting && <Confirm title="Delete booking?" description={'Booking #'+deleting.bookingId+' will be deleted.'} busy={busy} error={formError} onConfirm={remove} onClose={() => setDeleting(null)}/>}
  </>
}


