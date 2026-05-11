import cron from 'node-cron'
import Appointment from '../models/appointmentModel.js'


export const startReminderJob = () => {

    cron.schedule ('* * * * *', async () => {

        const now = new Date()
        
        const next24Hours = new Date (now.getTime() + 24 * 60 * 60 * 1000)

        const appointments = await Appointment.find ({
            status: 'confirmed',

            startTime: {
                $gte: now,
                $lte: next24Hours
            }
        })

        for (const appointment of appointments) {

            console.log (`
                📧 RECORDATORIO

                Turno próximo:
                ${appointment.clientEmail}
            `)
        }

    })

}
