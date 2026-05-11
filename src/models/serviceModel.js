import mongoose from 'mongoose'


const serviceSchema = new mongoose.Schema ({

    business: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Business',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    duration: {
        type: Number,
        required: true
    },
    price: {
        type: Number
    }

})

export default mongoose.model ('Service', serviceSchema)
