import mongoose from 'mongoose'
import Appointment from '../models/appointmentModel.js'
import Service from '../models/serviceModel.js'
import { sendAppointmentConfirmation } from '../notifications/emailService.js'
import { addMinutes } from '../utils/dateUtils.js'


export const createAppointment = async (data) => {

    const session = await mongoose.startSession()

    try {

        session.startTransaction()

        const {
            business,
            service,
            clientName,
            clientEmail,
            startTime
        } = data

        console.log ('📥 Nueva reserva recibida')

        const serviceDoc = await Service.findById(service)

        if (!serviceDoc) {
            throw new Error ('Servicio no encontrado')
        }

        const appointmentStart = new Date(startTime)

        const appointmentEnd = addMinutes (
            appointmentStart,
            serviceDoc.duration
        )

        console.log ('⏰ Inicio:', appointmentStart)
        console.log ('⏰ Fin:', appointmentEnd)

        const overlapping = await Appointment.findOne ({

            business,
            status: 'confirmed',

            startTime: { $lt: appointmentEnd },
            endTime: { $gt: appointmentStart }

        }).session(session)

        if (overlapping) {

            console.log ('Horario ocupado')
            throw new Error('El horario ya está reservado')

        }

        console.log ('Horario disponible')

        const [appointment] = await Appointment.create ([{

            business,
            service,
            clientName,
            clientEmail,
            startTime: appointmentStart,
            endTime: appointmentEnd

        }], { session })

        console.log ('🎉 Reserva creada')
        await session.commitTransaction()

        await sendAppointmentConfirmation ({
            clientName,
            clientEmail,
            startTime
        })

        return appointment

    } catch (error) {

        await session.abortTransaction()

        console.log('Transaction cancelada')
        throw error

    } finally {
        session.endSession()
    }

}

export const cancelAppointment = async (appointmentId) => {

    const session = await mongoose.startSession()

    try {

        session.startTransaction()

        console.log ('📥 Cancelando reserva:', appointmentId)

        const appointment = await Appointment.findById(appointmentId).session(session)

        if (!appointment) {
            throw new Error ('Reserva no encontrada')
        }

        if (appointment.status === 'cancelled') {
            throw new Error ('La reserva ya fue cancelada')
        }

        appointment.status = 'cancelled'

        await appointment.save ({ session })
        console.log ('✅ Reserva cancelada')

        await session.commitTransaction()

        return appointment

    } catch (error) {

        await session.abortTransaction()
        console.log ('Cancelación revertida')

        throw error

    } finally {
        session.endSession()
    }
    
}

export const getAppointments = async ({ businessId, date, status }) => {

    const filters = { business: businessId }

    if (status) {
        filters.status = status
    }

    if (date) {

        const start = new Date (date)
        start.setUTCHours (0, 0, 0, 0)

        const end = new Date (date)
        end.setUTCHours (23, 59, 59, 999)

        filters.startTime = {
            $gte: start,
            $lte: end
        }
    }

    return Appointment.find (filters)
        .populate('service')
        .sort({ startTime: 1 })

}
