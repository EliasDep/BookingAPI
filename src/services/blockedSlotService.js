import BlockedSlot from '../models/blockedSlotModel.js'


export const createBlockedSlot = async (data) => {

    const blockedSlot = await BlockedSlot.create(data)

    console.log ('🚫 Horario bloqueado')

    return blockedSlot

}
