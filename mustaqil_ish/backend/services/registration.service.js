import prisma from '../db.js'
import HttpError from '../utils/HttpError.js'

export async function getAll(eventId) {
   return prisma.registration.findMany({
      where: eventId ? { eventId } : {},
      orderBy: { createdAt: 'desc' },
      include: { event: { select: { id: true, title: true } } },
   })
}

export async function getById(id) {
   const registration = await prisma.registration.findUnique({
      where: { id },
      include: { event: { select: { id: true, title: true } } },
   })
   if (!registration) throw new HttpError(404, "Ro'yxatdan o'tish topilmadi")
   return registration
}

// LOYIHANING ASOSIY QISMI: joylar to'lganda ro'yxatdan o'tish yopiladi.
// Tekshiruv va yozish bitta tranzaksiyada, shunda bir vaqtda kelgan ikki so'rov
// oxirgi bo'sh joyni ikkalasi ham egallab qo'ya olmaydi.
export async function create({ eventId, fullName, email }) {
   return prisma.$transaction(async tx => {
      const event = await tx.event.findUnique({ where: { id: eventId } })
      if (!event) throw new HttpError(404, 'Tadbir topilmadi')

      const registeredCount = await tx.registration.count({ where: { eventId } })
      if (registeredCount >= event.capacity) {
         throw new HttpError(400, "Joylar to'lgan, ro'yxatdan o'tish yopilgan")
      }

      const exists = await tx.registration.findUnique({
         where: { eventId_email: { eventId, email } },
      })
      if (exists) throw new HttpError(409, "Bu email bilan allaqachon ro'yxatdan o'tilgan")

      return tx.registration.create({ data: { eventId, fullName, email } })
   })
}

export async function update(id, data) {
   const registration = await getById(id)

   if (data.email && data.email !== registration.email) {
      const exists = await prisma.registration.findUnique({
         where: { eventId_email: { eventId: registration.eventId, email: data.email } },
      })
      if (exists) throw new HttpError(409, "Bu email bilan allaqachon ro'yxatdan o'tilgan")
   }

   return prisma.registration.update({ where: { id }, data })
}

export async function remove(id) {
   await getById(id)
   await prisma.registration.delete({ where: { id } })
}
