import api from './api';

export const alertService = {
  triggerSOS: (data) => api.post('/sos', data),
  getAlerts: (status) => api.get('/sos', { params: { status } }),
  getActiveAlert: () => api.get('/sos/active'),
  getAlertById: (id) => api.get(`/sos/${id}`),
  resolveAlert: (id) => api.put(`/sos/${id}/resolve`),
  cancelAlert: (id) => api.put(`/sos/${id}/cancel`)
};
