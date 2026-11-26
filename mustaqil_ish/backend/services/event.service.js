import prisma from '../db.js'
import HttpError from '../utils/HttpError.js'

// Tadbirga nechta odam yozilgani va joy to'lganmi — shu yerda hisoblanadi
function withSeats(event) {
   const { _count, ...rest } = event
   const registeredCount = _count.registrations
   return {
      ...rest,
      registeredCount,
      seatsLeft: Math.max(event.capacity - registeredCount, 0),
      isFull: registeredCount >= event.capacity,
   }
}

export async function getAll() {
   const events = await prisma.event.findMany({
      orderBy: { date: 'asc' },
      include: { _count: { select: { registrations: true } } },
   })
   return events.map(withSeats)
}

export async function getById(id) {
   const event = await prisma.event.findUnique({
      where: { id },
      include: {
         registrations: { orderBy: { createdAt: 'desc' } },
         _count: { select: { registrations: true } },
      },
   })
   if (!event) throw new HttpError(404, 'Tadbir topilmadi')
   return withSeats(event)
}

export async function create(data) {
   const event = await prisma.event.create({
      data,
      include: { _count: { select: { registrations: true } } },
   })
   return withSeats(event)
}

export async function update(id, data) {
   const event = await getById(id)

   // Sig'imni allaqachon yozilganlar sonidan kam qilib bo'lmaydi
   if (data.capacity !== undefined && data.capacity < event.registeredCount) {
      throw new HttpError(
         400,
         `Sig'im ${event.registeredCount} dan kam bo'lishi mumkin emas, shuncha odam allaqachon yozilgan`
      )
   }

   const updated = await prisma.event.update({
      where: { id },
      data,
      include: { _count: { select: { registrations: true } } },
   })
   return withSeats(updated)
}

export async function remove(id) {
   await getById(id)
   // Registration'lar onDelete: Cascade orqali avtomatik o'chadi
   await prisma.event.delete({ where: { id } })
}

export async function getStats() {
   const events = await getAll()
   const totalRegistrations = events.reduce((sum, e) => sum + e.registeredCount, 0)
   const totalCapacity = events.reduce((sum, e) => sum + e.capacity, 0)
   const mostPopular = [...events].sort((a, b) => b.registeredCount - a.registeredCount)[0] || null

   return {
      totalEvents: events.length,
      totalRegistrations,
      fullEvents: events.filter(e => e.isFull).length,
      occupancyPercent: totalCapacity ? Math.round((totalRegistrations * 100) / totalCapacity) : 0,
      mostPopular: mostPopular && { id: mostPopular.id, title: mostPopular.title, registeredCount: mostPopular.registeredCount },
      events: events.map(e => ({
         id: e.id,
         title: e.title,
         registeredCount: e.registeredCount,
         capacity: e.capacity,
         isFull: e.isFull,
      })),
   }
}
