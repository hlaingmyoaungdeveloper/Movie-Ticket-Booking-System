import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge, Icon, Modal, Poster } from './UI'

export default function MovieCard({ movie }) {
  const [details, setDetails] = useState(false)
  const active = movie.status === 'ACTIVE'
  return <article className="movie-card"><button className="poster-button" onClick={() => setDetails(true)} aria-label={'View details for '+movie.movieName}><Poster movie={movie}/></button><div className="movie-card-body"><div className="movie-meta"><span>{movie.movieType}</span><span><Icon name="clock" size={15}/>{movie.movieDuration} min</span></div><button className="movie-title" onClick={() => setDetails(true)}>{movie.movieName}</button><p className="movie-description">{movie.movieDescription}</p><div className="movie-card-footer"><Badge value={movie.status}/>{active && <Link className="text-link" to={'/shows/movie/'+movie.movieId}>Showtimes <Icon name="arrow" size={16}/></Link>}</div></div>{details && <Modal title={movie.movieName} onClose={() => setDetails(false)} wide><div className="movie-detail"><Poster movie={movie}/><div><Badge value={movie.status}/><p className="muted movie-detail-meta">{movie.movieType} · {movie.movieDuration} min</p><p>{movie.movieDescription || 'No description available.'}</p>{active && <Link className="btn primary" to={'/shows/movie/'+movie.movieId}>View showtimes <Icon name="arrow"/></Link>}</div></div></Modal>}</article>
}

