import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
});

export const fetchMenu = (filter) => api.get('/menu', { params: { filter } });
export const addMenuItem = (payload) => api.post('/menu', payload);
export const fetchConsumers = () => api.get('/consumers');
export const registerConsumer = (payload) => api.post('/consumers', payload);

export default api;
