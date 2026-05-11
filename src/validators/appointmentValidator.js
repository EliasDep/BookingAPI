import { body } from 'express-validator'


export const createAppointmentValidation = [

    body('business')
        .isMongoId()
        .withMessage ('business inválido'),

    body('service')
        .isMongoId()
        .withMessage ('service inválido'),

    body('clientName')
        .trim()
        .notEmpty()
        .withMessage ('Nombre requerido'),

    body('clientEmail')
        .isEmail()
        .withMessage ('Email inválido'),

    body('startTime')
        .isISO8601()
        .withMessage ('Fecha inválida')

]
