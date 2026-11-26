import * as registrationService from '../services/registration.service.js'

export async function getAll(req, res) {
   const eventId = req.query.eventId ? Number(req.query.eventId) : undefined
   res.json(await registrationService.getAll(eventId))
}

export async function getById(req, res) {
   res.json(await registrationService.getById(Number(req.params.id)))
}

export async function create(req, res) {
   res.status(201).json(await registrationService.create(req.body))
}

export async function update(req, res) {
   res.json(await registrationService.update(Number(req.params.id), req.body))
}

export async function remove(req, res) {
   await registrationService.remove(Number(req.params.id))
   res.json({ message: "Ro'yxatdan o'tish o'chirildi" })
}
