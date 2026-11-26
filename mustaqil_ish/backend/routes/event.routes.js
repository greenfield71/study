import { Router } from 'express'
import * as eventController from '../controllers/event.controller.js'
import { validate, eventSchema, eventUpdateSchema } from '../validators/schemas.js'

const router = Router()

router.get('/', eventController.getAll)
router.get('/:id', eventController.getById)
router.post('/', validate(eventSchema), eventController.create)
router.put('/:id', validate(eventUpdateSchema), eventController.update)
router.delete('/:id', eventController.remove)

export default router
