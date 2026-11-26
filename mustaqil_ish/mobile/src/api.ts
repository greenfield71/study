import { API_URL } from '@/config';

// Web versiyadagi api.js bilan bir xil: fetch + xato bo'lsa backend xabarini throw qilish
async function request(path: string, options: { method?: string; body?: any } = {}) {
  const res = await fetch(API_URL + path, {
    method: options.method || 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Xatolik yuz berdi');
  return data;
}

export const api = {
  getEvents: () => request('/events'),
  getEvent: (id: number) => request(`/events/${id}`),
  createEvent: (body: any) => request('/events', { method: 'POST', body }),
  deleteEvent: (id: number) => request(`/events/${id}`, { method: 'DELETE' }),
  register: (body: any) => request('/registrations', { method: 'POST', body }),
  deleteRegistration: (id: number) => request(`/registrations/${id}`, { method: 'DELETE' }),
  getStats: () => request('/stats'),
};
