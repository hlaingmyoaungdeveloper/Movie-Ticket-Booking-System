import React from 'react'
import { Link } from 'react-router-dom'
import { movieApi, showApi, bookingApi, seatApi } from '../api'
import { useData } from '../data'
import { Icon, PageHeader, State } from '../components/UI'

const items = [
  {label:'Movies', icon:'film', api:movieApi, to:'/admin/movies'},
  {label:'Showtimes', icon:'calendar', api:showApi, to:'/admin/shows'},
  {label:'Bookings', icon:'ticket', api:bookingApi, to:'/admin/bookings'},
  {label:'Seats', icon:'seat', api:seatApi, to:'/seats'}
]
const loadTotals = async () => Promise.all(items.map(async item => {
  const response = await item.api.getAll(0, 1)
  return response.data?.data?.totalElements ?? 0
}))
export default function Dashboard() {
  const {data, loading, error, reload} = useData(loadTotals, 'Could not load the dashboard statistics.')
  return <><PageHeader title="Overview" description="Manage your cinema’s movies, showtimes, seats and bookings."/><State loading={loading} error={error} onRetry={reload}><div className="stats-grid">{items.map((item, i) => <Link className="stat-card" to={item.to} key={item.label}><span className="stat-icon"><Icon name={item.icon} size={24}/></span><div><p>{item.label}</p><strong>{data[i]?.toLocaleString() ?? '—'}</strong></div><Icon name="chevron" size={18}/></Link>)}</div></State><section className="dashboard-links"><h2>Manage cinema</h2><div className="management-grid">{items.map(item => <Link key={item.label} to={item.to}><span className="table-icon"><Icon name={item.icon}/></span><strong>{item.label}</strong><Icon name="arrow"/></Link>)}</div></section></>
}

