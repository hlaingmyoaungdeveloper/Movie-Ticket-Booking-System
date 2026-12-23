import React from 'react'
import { Link } from 'react-router-dom'
import { movieApi, showApi, bookingApi, seatApi } from '../api'
import { useData } from '../data'
import { Icon, PageHeader } from '../components/UI'

const items = [
  { label: 'Movies', description: 'Browse and add to the film catalogue', icon: 'film', api: movieApi, to: '/admin/movies' },
  { label: 'Showtimes', description: 'View the screening schedule', icon: 'calendar', api: showApi, to: '/admin/shows' },
  { label: 'Bookings', description: 'Manage and verify tickets', icon: 'ticket', api: bookingApi, to: '/admin/bookings' },
  { label: 'Seats', description: 'View and manage seats', icon: 'seat', api: seatApi, to: '/seats' }
]

const loadTotals = async () => Promise.all(items.map(async item => {
  const response = await item.api.getAll(0, 1)
  return response.data?.data?.totalElements ?? 0
}))

export default function Dashboard() {
  const { data, loading, error, reload } = useData(loadTotals, 'Could not load the dashboard statistics.')

  return <>
    <PageHeader title="Overview" description="Movies, screenings, bookings and seats at a glance."/>
    <section className="dashboard-overview" aria-label="Cinema totals" aria-busy={loading}>
      <div className="stats-grid">
        {items.map((item, i) => <Link className="stat-card" to={item.to} key={item.label}>
          <Icon className="stat-icon" name={item.icon} size={24}/>
          <div><p>{item.label}</p><strong>{loading || error ? '—' : data[i]?.toLocaleString() ?? '—'}</strong></div>
          <Icon name="chevron" size={18}/>
        </Link>)}
      </div>
      {loading && <p className="dashboard-notice" role="status"><span className="spinner" aria-hidden="true"/>Loading cinema totals…</p>}
      {error && <div className="dashboard-notice dashboard-error" role="alert">
        <Icon name="alert"/>
        <p>{error}</p>
        <button className="btn secondary small" onClick={reload}>Try again</button>
      </div>}
    </section>

    <section className="dashboard-links" aria-labelledby="management-title">
      <h2 id="management-title">Cinema operations</h2>
      <div className="management-grid">
        {items.map(item => <Link key={item.label} to={item.to}>
          <span className="table-icon"><Icon name={item.icon}/></span>
          <div><strong>{item.label}</strong><p>{item.description}</p></div>
          <Icon name="chevron"/>
        </Link>)}
      </div>
    </section>
  </>
}

