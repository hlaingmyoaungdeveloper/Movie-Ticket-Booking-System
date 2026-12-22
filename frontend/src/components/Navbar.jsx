import React, { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Icon } from './UI'

export const customerLinks = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/movies', label: 'Movies', icon: 'film' },
  { to: '/shows', label: 'Showtimes', icon: 'calendar' },
  { to: '/bookings', label: 'Bookings', icon: 'ticket' },
]
export function Brand({ to = '/' }) {
  return <Link className="brand" to={to}><span className="brand-mark"><Icon name="film" size={22}/></span><span>Cinema<span className="brand-accent">Hub</span></span></Link>
}
export default function Navbar() {
  const [openFor, setOpenFor] = useState(null)
  const location = useLocation()
  const open = openFor === location.key
  return <header className="customer-nav"><div className="nav-inner"><Brand/><button className="icon-button mobile-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpenFor(open ? null : location.key)}><Icon name={open ? 'close' : 'menu'}/></button><nav className={'customer-links '+(open ? 'nav-open' : '')} aria-label="Main navigation">{customerLinks.map(link => <NavLink key={link.to} end={link.to === '/'} to={link.to} onClick={() => setOpenFor(null)}><Icon name={link.icon} size={17}/>{link.label}</NavLink>)}<Link className="btn secondary small management-link" to="/admin" onClick={() => setOpenFor(null)}><Icon name="grid" size={17}/>Management</Link></nav></div></header>
}

