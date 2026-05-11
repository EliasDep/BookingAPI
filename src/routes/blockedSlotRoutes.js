import { Router } from 'express'
import { create } from '../controllers/blockedSlotController.js'
import { createBlockedSlotValidator } from '../validators/blockedSlotValidator.js'
import { validateFields } from '../middlewares/validationMiddleware.js'


const router = Router()

router.post ('/', createBlockedSlotValidator, validateFields, create)

export default router
