import api from './api';

export const incidentService = {
  createIncident: (data) => api.post('/incidents', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getIncidents: () => api.get('/incidents'),
  getIncidentById: (id) => api.get(`/incidents/${id}`),
  updateIncident: (id, data) => api.put(`/incidents/${id}`, data)
};
