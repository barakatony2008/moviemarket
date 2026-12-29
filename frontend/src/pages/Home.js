import { useEffect, useState } from 'react';
import API from '../api';
import MovieCard from '../components/MovieCard';
import AdBanner from '../components/AdBanner';

const CATS = ['All','Action','Romance','Love Story','Comedy','Drama','Horror','Sci-Fi','Thriller','Animation','Documentary'];

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  useEffect(() => { API.get('/movies', { params: { category, search } }).then(r => setMovies(r.data)); }, [category, search]);
  return (
    <div>
      <div className="hero text-white text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold">🎬 Movie_Market_Tony</h1><br></br>
          <p className="lead">Watch & download movies for FREE!</p>
          <input className="form-control form-control-lg mt-3 mx-auto" style={{ maxWidth: 500 }}
            placeholder="Search movies..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>
      <AdBanner position="home_top" />
      <div className="container my-4">
        <div className="d-flex flex-wrap gap-2 mb-4">
          {CATS.map(c => (
            <button key={c} className={`btn btn-sm ${category === c ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
        <div className="row">
          {movies.length === 0 && <p className="text-center text-muted">No movies found.</p>}
          {movies.map(m => <MovieCard key={m.id} movie={m} />)}
        </div>
      </div>
      <AdBanner position="home_bottom" />
    </div>
  );
}