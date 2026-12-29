
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function AdminLogin() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      const r = await API.post('/auth/login', {
        username,
        password
      });

      localStorage.setItem('token', r.data.token);

      nav('/admin');

    } catch (err) {
      setError(
        err.response?.data?.message || 'Login failed'
      );
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: 400 }}>
      <div className="card shadow">
        <div className="card-body p-4">

          <h3 className="text-center mb-3">
            🔐 Admin Login
          </h3>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <form onSubmit={submit}>

            <div className="mb-3">
              <label className="form-label">Username</label>

              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>

              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}
