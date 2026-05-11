import mongoose from 'mongoose'


const businessSchema = new mongoose.Schema ({

    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    openingHours: {
        type: [
        {
            dayOfWeek: Number,
            start: String,
            end: String
        }
        ]
    },
    slotDuration: {
        type: Number,
        default: 30
    },
    createdAt: {
        type: Date,
        default: Date.now
    }

})

export default mongoose.model ('Business', businessSchema)
