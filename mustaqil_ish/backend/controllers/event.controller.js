import * as eventService from '../services/event.service.js'

// Controller faqat so'rovni o'qiydi va javob qaytaradi.
// Hisob-kitob va tekshiruvlar service ichida.
// Express 5 async xatolarni o'zi ushlab, xato middleware'iga yuboradi.

export async function getAll(req, res) {
   res.json(await eventService.getAll())
}

export async function getById(req, res) {
   res.json(await eventService.getById(Number(req.params.id)))
}

export async function create(req, res) {
   res.status(201).json(await eventService.create(req.body))
}

export async function update(req, res) {
   res.json(await eventService.update(Number(req.params.id), req.body))
}

export async function remove(req, res) {
   await eventService.remove(Number(req.params.id))
   res.json({ message: "Tadbir o'chirildi" })
}

export async function getStats(req, res) {
   res.json(await eventService.getStats())
}
