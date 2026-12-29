import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API, { SERVER } from '../api';
export default function AdminDashboard() {
  const [movies, setMovies] = useState([]);
  const [stats, setStats] = useState({ total: 0, views: 0, likes: 0 });

  const load = () => {
    API.get('/movies').then(r => {
      setMovies(r.data);
      setStats({
        total: r.data.length,
        views: r.data.reduce((a, m) => a + (m.views || 0), 0),
        likes: r.data.reduce((a, m) => a + (m.likes || 0), 0),
      });
    });
  };
  useEffect(() => { load(); }, []);

  const del = async (id) => {
    if (!window.confirm('Delete this movie?')) return;
    await API.delete(`/movies/${id}`);
    load();
  };

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📊 Admin Dashboard</h2>
        <div className="d-flex gap-2">
          <Link to="/admin/upload" className="btn btn-success">⬆️ Upload Movie</Link>
          <Link to="/admin/ads" className="btn btn-warning">📢 Manage Ads</Link>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-4"><div className="card bg-primary text-white text-center p-3">
          <h3>{stats.total}</h3><small>Total Movies</small></div></div>
        <div className="col-md-4"><div className="card bg-success text-white text-center p-3">
          <h3>{stats.views}</h3><small>Total Views</small></div></div>
        <div className="col-md-4"><div className="card bg-danger text-white text-center p-3">
          <h3>{stats.likes}</h3><small>Total Likes</small></div></div>
      </div>

      <div className="card shadow">
        <div className="card-header bg-dark text-white">🎞️ All Movies</div>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Poster</th><th>Title</th><th>Category</th>
                <th>Release</th><th>Views</th><th>Likes</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {movies.length === 0 && (
                <tr><td colSpan="7" className="text-center text-muted py-4">No movies yet.</td></tr>
              )}
              {movies.map(m => (
                <tr key={m.id}>
                  <td>
                    <img src={m.poster ? SERVER + m.poster : 'https://via.placeholder.com/50x70'}
                      alt="" style={{ width: 50, height: 70, objectFit: 'cover' }} className="rounded" />
                  </td>
                  <td className="fw-bold">{m.title}</td>
                  <td><span className="badge bg-info text-dark">{m.category}</span></td>
                  <td>{m.release_date ? new Date(m.release_date).toLocaleDateString() : 'N/A'}</td>
                  <td>{m.views}</td>
                  <td>{m.likes}</td>
                  <td>
                    <Link to={`/movie/${m.id}`} className="btn btn-sm btn-outline-primary me-1">View</Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => del(m.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}