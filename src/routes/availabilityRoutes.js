import { Router } from 'express'
import { getAvailability } from '../controllers/availabilityController.js'
import { availabilityValidation } from '../validators/availabilityValidator.js'
import { validateFields } from '../middlewares/validationMiddleware.js'


const router = Router()

router.get ('/', availabilityValidation, validateFields, getAvailability)

export default router
