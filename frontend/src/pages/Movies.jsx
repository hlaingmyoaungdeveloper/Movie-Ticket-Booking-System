import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { movieApi } from '../api'
import { errorMessage, getAllPages, useData } from '../data'
import { Badge, DataTable, Field, FormError, Icon, Modal, PageHeader, Poster, Search, State, useToast } from '../components/UI'
import MovieCard from '../components/MovieCard'

const loadMovies = () => getAllPages(movieApi)
const initialForm = { movieName: '', movieDescription: '', movieType: '', movieDuration: '', status: 'ACTIVE', file: null }
export default function Movies({ management = false }) {
  const { data: movies, loading, error, reload } = useData(loadMovies, 'Could not load movies. Please try again.')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('ALL')
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState(null)
  const toast = useToast()
  const filtered = useMemo(() => movies.filter(m => (status === 'ALL' || m.status === status) && [m.movieName, m.movieType, m.movieDescription].some(v => v?.toLowerCase().includes(search.toLowerCase()))), [movies, search, status])
  const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }))
  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setFormError(null)
    try {
      const data = new FormData()
      data.append('request', new Blob([JSON.stringify({ movieName: form.movieName, movieDescription: form.movieDescription, movieType: form.movieType, movieDuration: parseInt(form.movieDuration), status: form.status })], { type: 'application/json' }))
      if (form.file) data.append('file', form.file)
      await movieApi.create(data)
      toast('Movie added successfully.')
      setAdding(false); setForm(initialForm); reload()
    } catch (err) { setFormError(errorMessage(err, 'Unable to add the movie. Please try again.')) }
    finally { setBusy(false) }
  }
  const columns = [
    {label: 'Movie', render: m => <div className="table-identity"><Poster movie={m}/><strong>{m.movieName}</strong></div>},
    {label: 'Genre', render: m => m.movieType},
    {label: 'Duration', render: m => m.movieDuration+' min'},
    {label: 'Status', render: m => <Badge value={m.status}/>},
    {label: 'Showtimes', render: m => m.status === 'ACTIVE' ? <Link className="text-link" to={'/shows/movie/'+m.movieId}>View shows <Icon name="arrow" size={16}/></Link> : '—'}
  ]
  return <><PageHeader title={management ? 'Movie management' : 'Movies'} description={management ? 'Manage the cinema’s movie catalogue.' : 'Find your next movie and explore available showtimes.'}>{management ? <button className="btn primary" onClick={() => {setForm(initialForm); setFormError(null); setAdding(true)}}><Icon name="plus"/>Add movie</button> : <Link className="btn secondary" to="/admin/movies"><Icon name="grid"/>Manage movies</Link>}</PageHeader>
    <div className="toolbar"><Search value={search} onChange={setSearch} placeholder="Search movies…"/><select aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}><option value="ALL">All statuses</option><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option></select><span className="result-count">{!loading && !error ? filtered.length+' movies' : ''}</span></div>
    <State loading={loading} error={error} onRetry={reload} empty={!filtered.length && 'No movies found'}>{management ? <DataTable caption="Movies" columns={columns} rows={filtered} rowKey={m => m.movieId}/> : <div className="movie-grid">{filtered.map(movie => <MovieCard key={movie.movieId} movie={movie}/>)}</div>}</State>
    {adding && <Modal title="Add new movie" onClose={busy ? () => {} : () => setAdding(false)}><form className="form-stack" onSubmit={submit}><Field label="Movie name"><input required value={form.movieName} onChange={e => set('movieName', e.target.value)}/></Field><Field label="Description"><textarea required rows="3" value={form.movieDescription} onChange={e => set('movieDescription', e.target.value)}/></Field><div className="form-row"><Field label="Genre"><input required value={form.movieType} onChange={e => set('movieType', e.target.value)}/></Field><Field label="Duration (minutes)"><input type="number" required min="1" max="600" value={form.movieDuration} onChange={e => set('movieDuration', e.target.value)}/></Field></div><Field label="Status"><select value={form.status} onChange={e => set('status', e.target.value)}><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option></select></Field><Field label="Movie image"><input type="file" accept="image/*" onChange={e => set('file', e.target.files[0])}/></Field><FormError error={formError}/><div className="dialog-actions"><button type="button" className="btn secondary" disabled={busy} onClick={() => setAdding(false)}>Cancel</button><button className="btn primary" disabled={busy}>{busy ? 'Adding…' : 'Add movie'}</button></div></form></Modal>}
  </>
}

