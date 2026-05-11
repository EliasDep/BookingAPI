import Business from '../models/businessModel.js'
import Service from '../models/serviceModel.js'
import Appointment from '../models/appointmentModel.js'
import BlockedSlot from '../models/blockedSlotModel.js'
import { combineDateAndTime, addMinutes } from '../utils/dateUtils.js'


export const getAvailableSlots = async (businessId, serviceId, date) => {

    console.log ('🔍 Generando disponibilidad para:', date)

    const business = await Business.findById (businessId)
    if (!business) throw new Error ('Negocio no encontrado')

    const service = await Service.findById (serviceId)
    if (!service) throw new Error ('Servicio no encontrado')

    const targetDate = new Date(date)

    const dayOfWeek = targetDate.getUTCDay()

    const workingDay = business.openingHours.find (d => d.dayOfWeek === dayOfWeek)

    if (!workingDay) {
        console.log ('🚫 Día no laboral')
        return []
    }

    const startDay = combineDateAndTime (targetDate, workingDay.start)
    const endDay = combineDateAndTime (targetDate, workingDay.end)

    const blockedSlots = await BlockedSlot.find ({
        business: businessId,
        startTime: { $lt: endDay },
        endTime: { $gt: startDay }
    })

    const appointments = await Appointment.find ({
        business: businessId,
        status: 'confirmed',
        startTime: { $gte: startDay, $lt: endDay }
    })

    console.log ('📌 Turnos existentes:', appointments.length)

    const slots = []
    let current = new Date(startDay)

    while (current < endDay) {

        const slotStart = new Date (current)
        const slotEnd = addMinutes (slotStart, service.duration)

        // Evitar que el turno termine fuera del horario laboral
        if (slotEnd > endDay) break

        const isOverlapping = appointments.some (app => {
            return (
                slotStart < app.endTime &&
                slotEnd > app.startTime
            )
        })

        const blockedOverlap = blockedSlots.some (block => {
            return (
                slotStart < block.endTime &&
                slotEnd > block.startTime
            )
        })

        if (!isOverlapping && !blockedOverlap) {

            slots.push ({
                start: slotStart,
                end: slotEnd
            })
            
        }

        // avanzar según configuración del negocio
        current = addMinutes (current, business.slotDuration)

    }

    console.log ('✅ Slots disponibles:', slots.length)
    return slots

}
