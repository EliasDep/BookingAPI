import mongoose from 'mongoose'


const appointmentSchema = new mongoose.Schema ({

    business: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Business',
        required: true
    },
    service: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    clientName: String,
    clientEmail: String,
    startTime: {
        type: Date,
        required: true,
        index: true
    },
    endTime: {
        type: Date,
        required: true,
        index: true
    },
    status: {
        type: String,
        enum: ['confirmed', 'cancelled'],
        default: 'confirmed'
    }
    }, {
    timestamps: true
    
})

//Índice para evitar doble booking a nivel DB
appointmentSchema.index (
    { business: 1, startTime: 1, endTime: 1 }
)

export default mongoose.model ('Appointment', appointmentSchema)
