import React from 'react'
import { Icon } from './UI'
import { money, dateTime } from '../data'

export default function BookingCard({ booking, show, onViewQR, onDelete }) {
  return <article className="booking-card">
    <div className="ticket-body">
      <div className="ticket-icon"><Icon name="ticket" size={28}/></div>
      <div className="booking-details">
        <span className="muted small-text">Booking #{booking.bookingId}</span>
        <h3>{show?.movie?.movieName || 'Movie booking'}</h3>
        <p>{booking.customerName}</p>
        <p className="muted"><Icon name="seat" size={17}/>Seats: {Array.from(booking.seatIds || []).join(', ') || '—'}</p>
        <p className="muted"><Icon name="calendar" size={17}/>{dateTime(show?.startTime || booking.bookingTime)}</p>
      </div>
    </div>
    <div className="ticket-stub">
      <div className="booking-total"><span className="muted">Total</span><strong>{money(booking.totalPrice)}</strong></div>
      <div className="booking-actions">
        {booking.qrCode && <button className="btn secondary" onClick={() => onViewQR(booking.bookingId)}><Icon name="qr"/>QR ticket</button>}
        <button className="icon-button danger-text" aria-label={'Delete booking '+booking.bookingId} onClick={() => onDelete(booking)}><Icon name="trash"/></button>
      </div>
    </div>
  </article>
}

