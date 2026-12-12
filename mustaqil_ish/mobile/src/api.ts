import { getApiUrl } from '@/config';

// Kirgandan keyin token shu yerda saqlanadi va har bir so'rovga qo'shiladi
let token: string | null = null;

export function setToken(value: string | null) {
  token = value;
}

// Web versiyadagi api.js bilan bir xil: fetch + xato bo'lsa backend xabarini throw qilish
async function request(path: string, options: { method?: string; body?: any } = {}) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(getApiUrl() + path, {
      method: options.method || 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    // Server o'chiq yoki telefon boshqa tarmoqda
    throw new Error(`Serverga ulanib bo'lmadi: ${getApiUrl()}`);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Xatolik yuz berdi');
  return data;
}

export const api = {
  login: (body: any) => request('/auth/login', { method: 'POST', body }),
  signup: (body: any) => request('/auth/register', { method: 'POST', body }),

  getEvents: () => request('/events'),
  getEvent: (id: number) => request(`/events/${id}`),
  createEvent: (body: any) => request('/events', { method: 'POST', body }),
  deleteEvent: (id: number) => request(`/events/${id}`, { method: 'DELETE' }),
  register: (body: any) => request('/registrations', { method: 'POST', body }),
  deleteRegistration: (id: number) => request(`/registrations/${id}`, { method: 'DELETE' }),
  getStats: () => request('/stats'),
};
