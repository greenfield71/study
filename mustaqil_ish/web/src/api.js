// Backend manzili. Backend boshqa portda ishlasa, shu yerni o'zgartiring.
export const API_URL = 'http://localhost:3000/api'

// fetch uchun kichik yordamchi: JSON yuboradi, xato bo'lsa backend xabarini throw qiladi.
// Kirilgan bo'lsa, token har bir so'rovga "Authorization: Bearer ..." sarlavhasi bilan qo'shiladi.
export async function request(path, options = {}) {
   const token = localStorage.getItem('token')
   const headers = { 'Content-Type': 'application/json' }
   if (token) headers.Authorization = `Bearer ${token}`

   const res = await fetch(API_URL + path, {
      ...options,
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
   })
   const data = await res.json().catch(() => ({}))

   // Token muddati o'tgan yoki buzilgan bo'lsa: chiqarib, kirish sahifasiga yuboramiz
   if (res.status === 401 && token) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
   }

   if (!res.ok) throw new Error(data.error || 'Xatolik yuz berdi')
   return data
}

export const api = {
   login: body => request('/auth/login', { method: 'POST', body }),
   signup: body => request('/auth/register', { method: 'POST', body }),

   getEvents: () => request('/events'),
   getEvent: id => request(`/events/${id}`),
   createEvent: body => request('/events', { method: 'POST', body }),
   updateEvent: (id, body) => request(`/events/${id}`, { method: 'PUT', body }),
   deleteEvent: id => request(`/events/${id}`, { method: 'DELETE' }),

   register: body => request('/registrations', { method: 'POST', body }),
   deleteRegistration: id => request(`/registrations/${id}`, { method: 'DELETE' }),

   getStats: () => request('/stats'),
}
