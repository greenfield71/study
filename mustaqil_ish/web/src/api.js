// Backend manzili. Backend boshqa portda ishlasa, shu yerni o'zgartiring.
export const API_URL = 'http://localhost:3000/api'

// fetch uchun kichik yordamchi: JSON yuboradi, xato bo'lsa backend xabarini throw qiladi
export async function request(path, options = {}) {
   const res = await fetch(API_URL + path, {
      ...options,
      headers: { 'Content-Type': 'application/json' },
      body: options.body ? JSON.stringify(options.body) : undefined,
   })
   const data = await res.json().catch(() => ({}))
   if (!res.ok) throw new Error(data.error || 'Xatolik yuz berdi')
   return data
}

export const api = {
   getEvents: () => request('/events'),
   getEvent: id => request(`/events/${id}`),
   createEvent: body => request('/events', { method: 'POST', body }),
   updateEvent: (id, body) => request(`/events/${id}`, { method: 'PUT', body }),
   deleteEvent: id => request(`/events/${id}`, { method: 'DELETE' }),

   register: body => request('/registrations', { method: 'POST', body }),
   deleteRegistration: id => request(`/registrations/${id}`, { method: 'DELETE' }),

   getStats: () => request('/stats'),
}
