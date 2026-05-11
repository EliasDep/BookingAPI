import { getAvailableSlots } from '../services/availabilityService.js'


export const getAvailability = async (req, res, next) => {

    try {

        const { businessId, serviceId, date } = req.query

        console.log ('Buscando slots disponibles para:', req.query)

        const slots = await getAvailableSlots (
            businessId,
            serviceId,
            date
        )

        return res.json ({
            success: true,
            count: slots.length,
            data: slots
        })

    } catch (error) {
        next(error)
    }

}
