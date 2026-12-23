import React, { useCallback, useMemo, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { showApi, movieApi, seatApi, bookingApi } from '../api'
import { dateTime, errorMessage, getAllPages, money, useData } from '../data'
import { DataTable, Field, FormError, Icon, Modal, PageHeader, Poster, Search, State, useToast } from '../components/UI'
import ShowCard from '../components/ShowCard'

const loadSeats = () => getAllPages(seatApi)
const parseIds = text => text.split(',').map(id => parseInt(id.trim())).filter(id => !isNaN(id))
const pricePerSeat = 12.50

function BookingForm({ show, onClose, onComplete }) {
  const seats = useData(loadSeats, 'Could not load the seat catalogue.')
  const [name, setName] = useState('')
  const [ids, setIds] = useState('')
  const [total, setTotal] = useState('')
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const selected = parseIds(ids)
  function updateIds(text) { setIds(text); setTotal((parseIds(text).length * pricePerSeat).toFixed(2)) }
  function toggle(seatId) { updateIds((selected.includes(seatId) ? selected.filter(id => id !== seatId) : [...selected, seatId]).join(', ')) }
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError(null)
    try {
      const response = await bookingApi.create({customerName:name, showId:show.showId, totalPrice:parseFloat(total), seatIds:selected})
      onComplete(response.data?.data)
    } catch (err) { setError(errorMessage(err, 'Unable to create booking. Please try again.')) }
    finally { setBusy(false) }
  }
  return <Modal title="Book tickets" onClose={busy ? () => {} : onClose} wide><div className="booking-show"><Poster movie={show.movie}/><div><h3>{show.movie?.movieName || 'Movie'}</h3><p className="muted">{dateTime(show.startTime)}</p></div></div><form className="form-stack" onSubmit={submit}><Field label="Customer name"><input required value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" autoComplete="name"/></Field><section className="seat-section"><h3>Choose seats</h3><p className="muted">Choose from the seat catalogue or enter seat IDs below.</p><State loading={seats.loading} error={seats.error} onRetry={seats.reload} empty={!seats.data.length && 'No seats listed'} icon="seat">{seats.data.length > 0 && <><div className="screen-marker">Screen</div><div className="seat-grid">{seats.data.map(seat => <button key={seat.seatId} type="button" className={'seat-button '+(selected.includes(seat.seatId) ? 'selected' : '')} aria-pressed={selected.includes(seat.seatId)} aria-label={'Seat '+seat.seatCode+' ('+seat.seatId+')'} title={'ID '+seat.seatId+' · '+(seat.status || '')} onClick={() => toggle(seat.seatId)}><Icon name="seat" size={20}/><span>{seat.seatCode}</span></button>)}</div><div className="seat-legend"><span><i/>Catalogue seat</span><span><i className="selected"/>Selected</span></div></>}</State></section><Field label="Seat IDs (comma separated)"><input required value={ids} onChange={e => updateIds(e.target.value)} placeholder="1, 2, 3"/></Field><div className="checkout-summary"><div><h3>Booking summary</h3><p className="muted">{selected.length} seats · {money(pricePerSeat)} per seat</p></div><Field label="Total price ($)"><input required type="number" min="0.01" step="0.01" value={total} onChange={e => setTotal(e.target.value)}/></Field></div><FormError error={error}/><button className="btn primary full-width" disabled={busy}><Icon name="ticket"/>{busy ? 'Booking…' : 'Book tickets · '+money(total)}</button></form></Modal>
}
export default function Shows({ management = false }) {
  const { movieId } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [confirmation, setConfirmation] = useState(null)
  const loader = useCallback(async () => {
    if (movieId) {
      const response = await showApi.getByMovieId(movieId)
      return response.data?.data || []
    }
    return getAllPages(showApi)
  }, [movieId])
  const movieLoader = useCallback(async () => {
    if (!movieId) return []
    const response = await movieApi.getById(movieId)
    return response.data?.data ? [response.data.data] : []
  }, [movieId])
  const movie = useData(movieLoader, 'Could not load the movie.')
  const {data:shows, loading, error, reload} = useData(loader, 'Could not load showtimes. Please try again.')
  const rows = useMemo(() => shows.filter(s => (s.movie?.movieName || '').toLowerCase().includes(search.toLowerCase())), [shows, search])
  const selectedMovie = movieId ? (shows[0]?.movie || movie.data[0]) : null
  const columns = [{label:'Movie',render:s => <div className="table-identity"><Poster movie={s.movie}/><strong>{s.movie?.movieName || 'Movie'}</strong></div>},{label:'Start',render:s => dateTime(s.startTime)},{label:'End',render:s => dateTime(s.endTime)},{label:'Actions',render:s => <button className="btn primary small" onClick={() => setSelected(s)}>Book tickets</button>}]
  return <>{movieId && <Link className="text-link back-link" to="/shows"><Icon name="back" size={18}/>All showtimes</Link>}<PageHeader title={selectedMovie ? selectedMovie.movieName : management ? 'Showtime management' : 'Showtimes'} description={movieId ? 'Choose your preferred showtime.' : 'Browse scheduled movies and choose a screening.'}/>{selectedMovie && <div className="movie-banner"><Poster movie={selectedMovie}/><div><h2>{selectedMovie.movieName}</h2><p className="muted">{selectedMovie.movieType} · {selectedMovie.movieDuration} min</p><p>{selectedMovie.movieDescription}</p></div></div>}<div className="toolbar"><Search value={search} onChange={setSearch} placeholder="Search showtimes by movie…"/><span className="result-count">{!loading && !error ? rows.length+' showtimes' : ''}</span></div><State loading={loading} error={error} onRetry={reload} empty={!rows.length && 'No showtimes found'} icon="calendar">{management ? <DataTable caption="Showtimes" columns={columns} rows={rows} rowKey={s => s.showId}/> : <div className="list-stack">{rows.map(show => <ShowCard key={show.showId} show={show} onBook={setSelected}/>)}</div>}</State>
    {selected && <BookingForm show={selected} onClose={() => setSelected(null)} onComplete={booking => {setConfirmation({booking, show:selected}); setSelected(null); toast('Booking created successfully.')}}/>}
    {confirmation && <Modal title="Booking successful" onClose={() => navigate(management ? '/admin/bookings' : '/bookings')}><div className="confirmation"><span className="confirmation-icon"><Icon name="check" size={32}/></span><h2>Your booking is ready</h2><p className="muted">{confirmation.show.movie?.movieName} · {dateTime(confirmation.show.startTime)}</p>{confirmation.booking?.bookingId && <p>Booking #{confirmation.booking.bookingId}</p>}{confirmation.booking?.qrCode && <a className="btn secondary" href={bookingApi.getQRCode(confirmation.booking.bookingId)} target="_blank" rel="noreferrer"><Icon name="qr"/>View QR ticket</a>}<button className="btn primary full-width" onClick={() => navigate(management ? '/admin/bookings' : '/bookings')}>View bookings <Icon name="arrow"/></button></div></Modal>}
  </>
}


