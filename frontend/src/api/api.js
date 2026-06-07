import axios from 'axios';

const API_BASE = 'http://localhost:5062/api';

const api = axios.create({ baseURL: API_BASE });

export const projeApi = {
  getAll: () => api.get('/Proje'),
  getById: (id) => api.get(`/Proje/${id}`),
  getDashboard: () => api.get('/Proje/dashboard'),
  create: (data) => api.post('/Proje', data),
  update: (id, data) => api.put(`/Proje/${id}`, data),
  delete: (id) => api.delete(`/Proje/${id}`),
};

export const gorevApi = {
  getByProje: (projeId) => api.get(`/Gorev/proje/${projeId}`),
  create: (data) => api.post('/Gorev', data),
  update: (id, data) => api.put(`/Gorev/${id}`, data),
  delete: (id) => api.delete(`/Gorev/${id}`),
};

export const ekipApi = {
  getByProje: (projeId) => api.get(`/EkipUyesi/proje/${projeId}`),
  create: (data) => api.post('/EkipUyesi', data),
  update: (id, data) => api.put(`/EkipUyesi/${id}`, data),
  delete: (id) => api.delete(`/EkipUyesi/${id}`),
};

export const butceApi = {
  getByProje: (projeId) => api.get(`/ButceKalemi/proje/${projeId}`),
  create: (data) => api.post('/ButceKalemi', data),
  update: (id, data) => api.put(`/ButceKalemi/${id}`, data),
  delete: (id) => api.delete(`/ButceKalemi/${id}`),
};

export const milestoneApi = {
  getByProje: (projeId) => api.get(`/Milestone/proje/${projeId}`),
  create: (data) => api.post('/Milestone', data),
  update: (id, data) => api.put(`/Milestone/${id}`, data),
  delete: (id) => api.delete(`/Milestone/${id}`),
};
