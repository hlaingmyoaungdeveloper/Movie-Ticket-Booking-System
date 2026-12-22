import React from 'react'
import { Icon, Poster } from './UI'
import { time, dateTime } from '../data'
export default function ShowCard({ show, onBook }) {
  return <article className="show-card"><Poster movie={show.movie}/><div className="show-info"><h3>{show.movie?.movieName || 'Movie'}</h3><p>{show.movie?.movieType} {show.movie?.movieDuration ? '· '+show.movie.movieDuration+' min' : ''}</p><span><Icon name="calendar" size={17}/>{dateTime(show.startTime)}</span></div><div className="show-time"><Icon name="clock" size={18}/><strong>{time(show.startTime)}</strong><span> – {time(show.endTime)}</span></div><button className="btn primary" onClick={() => onBook(show)}><Icon name="ticket"/>Book tickets</button></article>
}

