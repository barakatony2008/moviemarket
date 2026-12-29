import { Link } from 'react-router-dom';
import { SERVER } from '../api';
export default function MovieCard({ movie }) {
  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card h-100 shadow-sm movie-card">
        <img src={movie.poster ? SERVER + movie.poster : 'https://via.placeholder.com/300x400?text=No+Poster'}
          className="card-img-top" alt={movie.title} style={{ height: 320, objectFit: 'cover' }} />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title fw-bold">{movie.title}</h6>
          <span className="badge bg-primary mb-2 align-self-start">{movie.category}</span>
          <p className="small text-muted mb-2">{movie.release_date ? new Date(movie.release_date).toLocaleDateString() : 'N/A'}</p>
          <Link to={`/movie/${movie.id}`} className="btn btn-primary btn-sm mt-auto">View</Link>
        </div>
      </div>
    </div>
  );
}