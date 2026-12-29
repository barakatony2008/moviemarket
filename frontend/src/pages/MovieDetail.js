import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API, { SERVER } from '../api';
import AdBanner from '../components/AdBanner';

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    API.get(`/movies/${id}`).then(r => setMovie(r.data));
    API.get(`/comments/${id}`).then(r => setComments(r.data));
  }, [id]);

  const like = async () => {
    if (liked) return;
    const r = await API.post(`/movies/${id}/like`);
    setMovie({ ...movie, likes: r.data.likes }); setLiked(true);
  };
  const share = () => {
    if (navigator.share) navigator.share({ title: movie.title, url: window.location.href });
    else { navigator.clipboard.writeText(window.location.href); alert('Link copied!'); }
  };
  const submit = async (e) => {
    e.preventDefault(); if (!text.trim()) return;
    await API.post(`/comments/${id}`, { user_name: name || 'Guest', comment: text });
    setText('');
    const r = await API.get(`/comments/${id}`); setComments(r.data);
  };
  if (!movie) return <div className="container my-5">Loading...</div>;

  return (
    <div className="container my-4">
      <AdBanner position="detail_top" />
      <div className="row">
        <div className="col-md-4">
          <img src={movie.poster ? SERVER + movie.poster : 'https://via.placeholder.com/400x600'}
            className="img-fluid rounded shadow" alt={movie.title} />
        </div>
        <div className="col-md-8">
          <h2>{movie.title}</h2>
          <span className="badge bg-primary me-2">{movie.category}</span>
          <span className="text-muted">Released: {movie.release_date ? new Date(movie.release_date).toLocaleDateString() : 'N/A'}</span>
          <p className="mt-3">{movie.description}</p>
          <div className="d-flex gap-2 mb-3">
            <button className="btn btn-outline-danger" onClick={like}>❤️ Like ({movie.likes})</button>
            <button className="btn btn-outline-secondary" onClick={share}>🔗 Share</button>
            {movie.video_url && <a href={SERVER + movie.video_url} download className="btn btn-success">⬇️ Download</a>}
          </div>
          {movie.trailer_url && (<div className="mb-3"><h5>Trailer</h5>
            <video src={SERVER + movie.trailer_url} controls className="w-100 rounded" /></div>)}
          {movie.video_url && (<div className="mb-3"><h5>Full Movie</h5>
            <video src={SERVER + movie.video_url} controls className="w-100 rounded" /></div>)}
        </div>
      </div>
      <AdBanner position="detail_bottom" />
      <hr /><h4>Comments ({comments.length})</h4>
      <form onSubmit={submit} className="mb-3">
        <input className="form-control mb-2" placeholder="Your name (optional)" value={name} onChange={e => setName(e.target.value)} />
        <textarea className="form-control mb-2" rows="2" placeholder="Write a comment..." value={text} onChange={e => setText(e.target.value)} />
        <button className="btn btn-primary">Post Comment</button>
      </form>
      {comments.map(c => (
        <div key={c.id} className="card mb-2"><div className="card-body">
          <strong>{c.user_name}</strong> <small className="text-muted">{new Date(c.created_at).toLocaleString()}</small>
          <p className="mb-0 mt-1">{c.comment}</p>
        </div></div>
      ))}
    </div>
  );
}