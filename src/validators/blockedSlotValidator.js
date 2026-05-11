import { body } from 'express-validator'


export const createBlockedSlotValidator = [

    body('business')
        .isMongoId()
        .withMessage('business inválido'),

    body('startTime')
        .isISO8601()
        .withMessage('startTime inválido'),

    body('endTime')
        .isISO8601()
        .withMessage('endTime inválido'),

    body('reason')
        .optional()
        .isString()

]
