import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function fetchFruits(params = {}) {
  const query = new URLSearchParams();

  if (params.color) query.set('color', params.color);
  if (params.in_season !== undefined && params.in_season !== '') {
    query.set('in_season', params.in_season);
  }
  if (params.name) query.set('name', params.name);

  const url = `${API_URL}/fruit${query.toString() ? `?${query}` : ''}`;
  const response = await axios.get(url);
  return response.data;
}
