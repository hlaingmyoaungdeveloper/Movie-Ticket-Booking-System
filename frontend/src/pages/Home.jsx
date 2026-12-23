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
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <h1 id="home-title">Your next<br/>cinema night.</h1>
        <p>Explore movies on the big screen, choose a screening and book the seats you want.</p>
        <div className="hero-actions">
          <Link to="/movies" className="btn primary"><Icon name="ticket"/>Browse movies</Link>
          <Link to="/shows" className="btn secondary">View showtimes</Link>
        </div>
      </div>
      <div className="hero-visual">
        <img className="auditorium-photo" src="/images/cinema-auditorium.jpg" alt="Rows of red velvet seats facing a cinema screen" width="1536" height="1024" fetchPriority="high"/>
      </div>
      {featured && <div className="featured-film">
        <Poster movie={featured}/>
        <div className="featured-film-info">
          <span className="muted">Featured movie</span>
          <h2>{featured.movieName}</h2>
          <p>{featured.movieType} <span aria-hidden="true">/</span> {featured.movieDuration} min</p>
        </div>
        <Link className="btn secondary" to={'/shows/movie/'+featured.movieId}>Find showtimes <Icon name="calendar" size={18}/></Link>
      </div>}
    </section>

    <section className="home-section" aria-labelledby="now-showing-title">
      <div className="section-heading">
        <h2 id="now-showing-title">Now showing</h2>
        <Link className="text-link" to="/movies">View all movies <Icon name="chevron" size={17}/></Link>
      </div>
      <State loading={loading} error={error} onRetry={reload} empty={!active.length && 'No movies showing right now'}>
        {active.length > 0 && <div className="movie-grid">{active.slice(0, 4).map(movie => <MovieCard key={movie.movieId} movie={movie}/>)}</div>}
      </State>
    </section>

    <section className="quick-links" aria-label="Quick links">
      <Link to="/shows">
        <span className="quick-icon"><Icon name="calendar"/></span>
        <div><h3>Find a showtime</h3><p>See upcoming screenings.</p></div>
        <Icon name="chevron"/>
      </Link>
      <Link to="/bookings">
        <span className="quick-icon"><Icon name="ticket"/></span>
        <div><h3>Booking history</h3><p>Access your tickets and QR codes.</p></div>
        <Icon name="chevron"/>
      </Link>
    </section>
  </>
}


