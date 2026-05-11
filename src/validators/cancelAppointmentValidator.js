import { param } from 'express-validator'


export const cancelAppointmentValidation = [

  param('id')
    .isMongoId()
    .withMessage ('ID inválido')

]
