import { Router } from 'express'
import { create, cancel, getAll } from '../controllers/appointmentController.js'
import { createAppointmentValidation } from '../validators/appointmentValidator.js'
import { cancelAppointmentValidation } from '../validators/cancelAppointmentValidator.js'
import { listAppointmentsValidation } from '../validators/listAppointmentValidator.js'
import { validateFields } from '../middlewares/validationMiddleware.js'


const router = Router()

router.post ('/', createAppointmentValidation, validateFields, create)
router.patch ('/:id/cancel', cancelAppointmentValidation, validateFields, cancel)
router.get ('/', listAppointmentsValidation, validateFields, getAll)

export default router
