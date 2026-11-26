import { Router } from 'express'
import eventRoutes from './event.routes.js'
import registrationRoutes from './registration.routes.js'
import { getStats } from '../controllers/event.controller.js'

const router = Router()

router.use('/events', eventRoutes)
router.use('/registrations', registrationRoutes)
router.get('/stats', getStats)

export default router
