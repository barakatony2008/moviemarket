import { useEffect, useState } from 'react';
import API, { SERVER } from '../api';

const POSITIONS = ['home_top','home_bottom','home_left','home_right','detail_top','detail_bottom'];

export default function AdsManager() {
  const [ads, setAds] = useState([]);
  const [form, setForm] = useState({ title: '', link_url: '', position: 'home_top' });
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState('');

  const load = () => API.get('/ads').then(r => setAds(r.data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('link_url', form.link_url);
    fd.append('position', form.position);
    if (image) fd.append('image', image);
    try {
      await API.post('/ads', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMsg('✅ Ad added!');
      setForm({ title: '', link_url: '', position: 'home_top' });
      setImage(null); load();
    } catch (err) { setMsg('❌ ' + (err.response?.data?.message || 'Failed')); }
  };

  const del = async (id) => {
    if (!window.confirm('Delete this ad?')) return;
    await API.delete(`/ads/${id}`); load();
  };

  return (
    <div className="container my-4">
      <h2 className="mb-4">📢 Advertisement Manager</h2>
      {msg && <div className="alert alert-info">{msg}</div>}
      <div className="row">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-header bg-warning">Add New Ad</div>
            <div className="card-body">
              <form onSubmit={submit}>
                <div className="mb-2">
                  <label className="form-label">Title</label>
                  <input className="form-control" value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Link URL</label>
                  <input className="form-control" placeholder="https://..."
                    value={form.link_url}
                    onChange={e => setForm({ ...form, link_url: e.target.value })} />
                </div>
                <div className="mb-2">
                  <label className="form-label">Position</label>
                  <select className="form-select" value={form.position}
                    onChange={e => setForm({ ...form, position: e.target.value })}>
                    {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Banner Image</label>
                  <input type="file" accept="image/*" className="form-control"
                    onChange={e => setImage(e.target.files[0])} />
                </div>
                <button className="btn btn-warning w-100">Add Advertisement</button>
              </form>
            </div>
          </div>
        </div>
        <div className="col-md-7">
          <div className="card shadow">
            <div className="card-header bg-dark text-white">Active Ads ({ads.length})</div>
            <div className="card-body">
              {ads.length === 0 && <p className="text-muted">No ads yet.</p>}
              {ads.map(a => (
                <div key={a.id} className="d-flex align-items-center mb-3 border-bottom pb-2">
                  {a.image_url && <img src={SERVER + a.image_url} alt=""
                    style={{ width: 120, height: 60, objectFit: 'cover' }} className="rounded me-3" />}
                  <div className="flex-grow-1">
                    <strong>{a.title}</strong><br />
                    <small className="text-muted">{a.position}</small>
                  </div>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => del(a.id)}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}