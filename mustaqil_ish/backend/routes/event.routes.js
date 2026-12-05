import { Router } from 'express'
import * as eventController from '../controllers/event.controller.js'
import { auth } from '../middlewares/auth.js'
import { validate, eventSchema, eventUpdateSchema } from '../validators/schemas.js'

const router = Router()

// Ko'rish hamma uchun ochiq
router.get('/', eventController.getAll)
router.get('/:id', eventController.getById)

// Qo'shish, tahrirlash, o'chirish faqat tizimga kirganlar uchun (auth)
router.post('/', auth, validate(eventSchema), eventController.create)
router.put('/:id', auth, validate(eventUpdateSchema), eventController.update)
router.delete('/:id', auth, eventController.remove)

export default router
