import { createAppointment, cancelAppointment, getAppointments } from '../services/appointmentService.js'


export const create = async (req, res, next) => {

    try {

        const appointment = await createAppointment (req.body)

        return res.status(201).json ({
            success: true,
            data: appointment
        })

    } catch (error) {
        next(error)
    }

}

export const cancel = async (req, res, next) => {

    try {

        const { id } = req.params

        const appointment = await cancelAppointment(id)

        return res.json ({
            success: true,
            message: 'Reserva cancelada',
            data: appointment
        })

    } catch (error) {
        next(error)
    }

}

export const getAll = async (req, res, next) => {

    try {

        const appointments = await getAppointments (req.query)

        return res.json ({
            success: true,
            count: appointments.length,
            data: appointments
        })

    } catch (error) {
        next(error)
    }

}
