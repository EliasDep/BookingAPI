import { query } from 'express-validator'


export const availabilityValidation = [

    query('businessId')
        .notEmpty().withMessage ('businessId es requerido')
        .isMongoId().withMessage ('businessId inválido'),

    query('serviceId')
        .notEmpty().withMessage ('serviceId es requerido')
        .isMongoId().withMessage ('serviceId inválido'),

    query('date')
        .notEmpty().withMessage ('date es requerido')
        .isISO8601().withMessage ('date debe ser formato YYYY-MM-DD')

]
