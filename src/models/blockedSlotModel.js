import mongoose from 'mongoose'


const blockedSlotSchema = new mongoose.Schema ({

    business: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Business',
        required: true
    },

    startTime: {
        type: Date,
        required: true
    },

    endTime: {
        type: Date,
        required: true
    },

    reason: {
        type: String
    }

    }, {
    timestamps: true

})

export default mongoose.model ('BlockedSlot', blockedSlotSchema)
