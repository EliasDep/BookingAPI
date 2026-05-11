import express from 'express'
import appointmentRoutes from './routes/appointmentRoutes.js'
import availabilityRoutes from './routes/availabilityRoutes.js'
import blockedSlotRoutes from './routes/blockedSlotRoutes.js'
import { globalErrorHandler } from './middlewares/errorMiddleware.js'
import { startReminderJob } from './utils/reminderUtils.js'


const app = express()

app.use (express.json())

startReminderJob()

app.use ('/api/appointments', appointmentRoutes)
app.use ('/api/availability', availabilityRoutes)
app.use ('/api/blocked-slots', blockedSlotRoutes)

app.use (globalErrorHandler)

export default app
