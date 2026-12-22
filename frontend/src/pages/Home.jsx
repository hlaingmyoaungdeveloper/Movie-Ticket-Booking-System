import React from 'react'
import { Link } from 'react-router-dom'
import { movieApi } from '../api'
import { getAllPages, useData } from '../data'
import { Icon, Poster, State } from '../components/UI'
import MovieCard from '../components/MovieCard'

const loadMovies = () => getAllPages(movieApi)
export default function Home() {
  const { data, loading, error, reload } = useData(loadMovies, 'Could not load the movie catalogue. Please try again.')
  const active = data.filter(movie => movie.status === 'ACTIVE')
  const featured = active[0]
  return <>
    <section className="hero"><div className="hero-copy"><span className="hero-kicker"><span/> YOUR NEXT MOVIE NIGHT</span><h1>Big screen.<br/>Better nights.</h1><p>Discover movies, find a showtime that works for you and book your seats for the next cinema experience.</p><div className="hero-actions"><Link to="/movies" className="btn primary">Explore movies <Icon name="arrow"/></Link><Link to="/shows" className="btn secondary"><Icon name="calendar"/> View showtimes</Link></div></div>
      <div className="hero-visual">{featured ? <><Poster movie={featured}/><div className="featured-label"><span>NOW SHOWING</span><h2>{featured.movieName}</h2><p>{featured.movieType} · {featured.movieDuration} min</p><Link to={'/shows/movie/'+featured.movieId}>Find showtimes <Icon name="arrow" size={16}/></Link></div></> : <div className="cinema-art" aria-hidden="true"><div className="cinema-screen"><Icon name="film" size={56}/></div><div className="cinema-seats">{Array.from({length: 12}, (_, i) => <span key={i}/>)}</div></div>}</div>
    </section>
    <section className="home-section"><div className="section-heading"><div><h2>Now showing</h2><p>Discover what’s on the big screen.</p></div><Link className="text-link" to="/movies">All movies <Icon name="arrow" size={17}/></Link></div><State loading={loading} error={error} onRetry={reload} empty={!active.length && 'No movies showing right now'}>{active.length > 0 && <div className="movie-grid">{active.slice(0, 4).map(movie => <MovieCard key={movie.movieId} movie={movie}/>)}</div>}</State></section>
    <section className="quick-links"><Link to="/shows"><span className="quick-icon"><Icon name="calendar"/></span><div><h3>Find a showtime</h3><p>Choose a movie and time.</p></div><Icon name="arrow"/></Link><Link to="/bookings"><span className="quick-icon"><Icon name="ticket"/></span><div><h3>Booking history</h3><p>Access your tickets and QR codes.</p></div><Icon name="arrow"/></Link></section>
  </>
}

