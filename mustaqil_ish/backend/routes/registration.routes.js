import { Router } from 'express'
import * as registrationController from '../controllers/registration.controller.js'
import { validate, registrationSchema, registrationUpdateSchema } from '../validators/schemas.js'

const router = Router()

router.get('/', registrationController.getAll)
router.get('/:id', registrationController.getById)
router.post('/', validate(registrationSchema), registrationController.create)
router.put('/:id', validate(registrationUpdateSchema), registrationController.update)
router.delete('/:id', registrationController.remove)

export default router
