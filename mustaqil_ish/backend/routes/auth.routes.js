import { Router } from 'express'
import * as authController from '../controllers/auth.controller.js'
import { auth } from '../middlewares/auth.js'
import { validate, registerSchema, loginSchema } from '../validators/schemas.js'

const router = Router()

router.post('/register', validate(registerSchema), authController.register)
router.post('/login', validate(loginSchema), authController.login)
router.get('/me', auth, authController.me)

export default router
