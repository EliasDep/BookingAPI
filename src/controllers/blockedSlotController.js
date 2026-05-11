import { createBlockedSlot } from '../services/blockedSlotService.js'


export const create = async (req, res, next) => {

    try {

        const blockedSlot = await createBlockedSlot(req.body)

        return res.status(201).json ({
            success: true,
            data: blockedSlot
        })

    } catch (error) {
        next(error)
    }

}
