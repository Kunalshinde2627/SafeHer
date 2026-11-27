import api from './api';

export const contactService = {
  getContacts: () => api.get('/contacts'),
  addContact: (data) => api.post('/contacts', data),
  updateContact: (id, data) => api.put(`/contacts/${id}`, data),
  deleteContact: (id) => api.delete(`/contacts/${id}`)
};
