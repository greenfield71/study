import { Router } from 'express'
import authRoutes from './auth.routes.js'
import eventRoutes from './event.routes.js'
import registrationRoutes from './registration.routes.js'
import { getStats } from '../controllers/event.controller.js'

const router = Router()

router.use('/auth', authRoutes)
router.use('/events', eventRoutes)
router.use('/registrations', registrationRoutes)
router.get('/stats', getStats)

export default router
