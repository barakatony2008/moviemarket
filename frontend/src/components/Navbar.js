import { Link, useNavigate } from 'react-router-dom';
export default function Navbar() {
  const nav = useNavigate();
  const token = localStorage.getItem('token');
  const logout = () => { localStorage.removeItem('token'); nav('/'); };
  return (
    <nav className="navbar navbar-expand-lg navbar-dark shadow-sm movie-navbar">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🎬 MovieMarket</Link>
        <div className="ms-auto d-flex gap-2">
          {token ? (<>
            <Link className="btn btn-outline-light btn-sm" to="/admin">Dashboard</Link>
            <button className="btn btn-danger btn-sm" onClick={logout}>Logout</button>
          </>) : <Link className="btn btn-outline-light btn-sm" to="/admin/login">Admin</Link>}
        </div>
      </div>
    </nav>
  );
}