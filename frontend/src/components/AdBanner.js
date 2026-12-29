import { useEffect, useState } from 'react';
import API, { SERVER } from '../api';
export default function AdBanner({ position = 'home_top' }) {
  const [ads, setAds] = useState([]);
  useEffect(() => { API.get('/ads').then(r => setAds(r.data.filter(a => a.position === position))); }, [position]);
  if (!ads.length) return null;
  return (
    <div className="container my-3">
      {ads.map(ad => (
        <a key={ad.id} href={ad.link_url || '#'} target="_blank" rel="noreferrer" className="d-block mb-2">
          {ad.image_url ? <img src={SERVER + ad.image_url} alt={ad.title} className="img-fluid rounded shadow-sm w-100" />
            : <div className="alert alert-info text-center">{ad.title}</div>}
        </a>
      ))}
    </div>
  );
}