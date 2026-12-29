
import axios from 'axios';

const SERVER = 'https://moviemarket-qlw2.onrender.com';

const API = axios.create({
  baseURL: `${SERVER}/api`
});

API.interceptors.request.use(c => {
  const t = localStorage.getItem('token');
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});

export { SERVER };
export default API;
