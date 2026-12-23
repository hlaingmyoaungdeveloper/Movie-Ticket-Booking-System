import React, { useState } from 'react'
import { Routes, Route, Outlet, Link, NavLink, useLocation } from 'react-router-dom'
import Navbar, { Brand } from './components/Navbar'
import { Icon, ToastProvider } from './components/UI'
import Home from './pages/Home'
import Movies from './pages/Movies'
import Shows from './pages/Shows'
import Bookings from './pages/Bookings'
import Seats from './pages/Seats'
import Dashboard from './pages/Dashboard'

const adminLinks = [
  { to: '/admin', label: 'Overview', icon: 'grid' },
  { to: '/admin/movies', label: 'Movies', icon: 'film' },
  { to: '/admin/shows', label: 'Showtimes', icon: 'calendar' },
  { to: '/seats', label: 'Seats', icon: 'seat' },
  { to: '/admin/bookings', label: 'Bookings', icon: 'ticket' },
]
function CustomerLayout() {
  return <div className="customer-theme app-shell"><Navbar/><main className="customer-main"><Outlet/></main><footer className="customer-footer"><div><Brand/><p>© 2026 CinemaHub</p></div><nav aria-label="Footer navigation"><Link to="/movies">Movies</Link><Link to="/shows">Showtimes</Link><Link to="/bookings">Bookings</Link></nav></footer></div>
}
function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileKey, setMobileKey] = useState(null)
  const location = useLocation()
  const mobileOpen = mobileKey === location.key
  const current = adminLinks.find(link => link.to === location.pathname)?.label || 'Management'
  return <div className={'admin-theme admin-shell '+(collapsed ? 'sidebar-collapsed' : '')}>
    {mobileOpen && <button aria-label="Close sidebar" className="sidebar-overlay" onClick={() => setMobileKey(null)}/>}
    <aside className={'admin-sidebar '+(mobileOpen ? 'sidebar-open' : '')}><div className="sidebar-brand"><Brand to="/admin"/></div><div className="sidebar-label">Cinema management</div><nav aria-label="Management navigation">{adminLinks.map(link => <NavLink end key={link.to} to={link.to} title={link.label} onClick={() => setMobileKey(null)}><Icon name={link.icon}/><span>{link.label}</span></NavLink>)}</nav><Link to="/" className="sidebar-exit" title="Customer site"><Icon name="back"/><span>Customer site</span></Link></aside>
    <div className="admin-body"><header className="admin-topbar"><div><button className="icon-button sidebar-desktop-toggle" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed} onClick={() => setCollapsed(!collapsed)}><Icon name="menu"/></button><button className="icon-button sidebar-mobile-toggle" aria-label="Open sidebar" aria-expanded={mobileOpen} onClick={() => setMobileKey(location.key)}><Icon name="menu"/></button><span className="topbar-path">Management <Icon name="chevron" size={14}/> <strong>{current}</strong></span></div><Link to="/" className="btn secondary small"><Icon name="film" size={17}/>Customer site</Link></header><main className="admin-main"><Outlet/></main></div>
  </div>
}
export default function App() {
  return <ToastProvider><Routes><Route element={<CustomerLayout/>}><Route path="/" element={<Home/>}/><Route path="/movies" element={<Movies/>}/><Route path="/shows" element={<Shows key="all"/>}/><Route path="/shows/movie/:movieId" element={<Shows/>}/><Route path="/bookings" element={<Bookings/>}/></Route><Route element={<AdminLayout/>}><Route path="/admin" element={<Dashboard/>}/><Route path="/admin/movies" element={<Movies management/>}/><Route path="/admin/shows" element={<Shows management/>}/><Route path="/admin/bookings" element={<Bookings management/>}/><Route path="/seats" element={<Seats/>}/></Route><Route path="*" element={<CustomerLayout/>}><Route path="*" element={<div className="state-panel"><h1>Page not found</h1><Link className="btn primary" to="/">Return home</Link></div>}/></Route></Routes></ToastProvider>
}


