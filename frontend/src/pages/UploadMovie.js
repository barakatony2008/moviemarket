import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const CATS = ['Action','Romance','Love Story','Comedy','Drama','Horror','Sci-Fi','Thriller','Animation','Documentary'];

export default function UploadMovie() {
  const [form, setForm] = useState({
    title: '', description: '', category: 'Action', release_date: ''
  });
  const [poster, setPoster] = useState(null);
  const [video, setVideo] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setMsg('');
    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('description', form.description);
    fd.append('category', form.category);
    fd.append('release_date', form.release_date);
    if (poster) fd.append('poster', poster);
    if (video) fd.append('video', video);
    if (trailer) fd.append('trailer', trailer);

    try {
      await API.post('/movies', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMsg('✅ Movie uploaded successfully!');
      setTimeout(() => nav('/admin'), 1200);
    } catch (err) {
      setMsg('❌ ' + (err.response?.data?.message || 'Upload failed'));
    } finally { setLoading(false); }
  };

  return (
    <div className="container my-4" style={{ maxWidth: 700 }}>
      <div className="card shadow">
        <div className="card-header bg-success text-white">
          <h4 className="mb-0">⬆️ Upload New Movie</h4>
        </div>
        <div className="card-body p-4">
          {msg && <div className="alert alert-info">{msg}</div>}
          <form onSubmit={submit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Title *</label>
              <input className="form-control" required value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Description</label>
              <textarea className="form-control" rows="3" value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Category *</label>
                <select className="form-select" value={form.category}
                  onChange={e => setForm({ ...form, category: e.target.value })}>
                  {CATS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Release Date</label>
                <input type="date" className="form-control" value={form.release_date}
                  onChange={e => setForm({ ...form, release_date: e.target.value })} />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">🖼️ Poster Image</label>
              <input type="file" accept="image/*" className="form-control"
                onChange={e => setPoster(e.target.files[0])} />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">🎬 Full Movie (video)</label>
              <input type="file" accept="video/*" className="form-control"
                onChange={e => setVideo(e.target.files[0])} />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">🎞️ Trailer (optional)</label>
              <input type="file" accept="video/*" className="form-control"
                onChange={e => setTrailer(e.target.files[0])} />
            </div>
            <button className="btn btn-success w-100" disabled={loading}>
              {loading ? 'Uploading...' : 'Upload Movie'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}