import { query } from 'express-validator'


export const listAppointmentsValidation = [

    query('businessId')
        .isMongoId()
        .withMessage ('businessId inválido'),

    query('date')
        .optional()
        .isISO8601()
        .withMessage ('Fecha inválida'),

    query('status')
        .optional()
        .isIn (['confirmed', 'cancelled'])

]
