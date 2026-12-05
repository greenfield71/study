import { Router } from 'express'
import * as registrationController from '../controllers/registration.controller.js'
import { auth } from '../middlewares/auth.js'
import { validate, registrationSchema, registrationUpdateSchema } from '../validators/schemas.js'

const router = Router()

// Ko'rish va tadbirga yozilish hamma uchun ochiq
router.get('/', registrationController.getAll)
router.get('/:id', registrationController.getById)
router.post('/', validate(registrationSchema), registrationController.create)

// Ishtirokchini tahrirlash va o'chirish faqat tizimga kirganlar uchun (auth)
router.put('/:id', auth, validate(registrationUpdateSchema), registrationController.update)
router.delete('/:id', auth, registrationController.remove)

export default router
