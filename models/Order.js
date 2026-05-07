const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customer: {type: mongoose.Schema.Types.ObjectId, ref: 'Customer'},
    products: [
        {
            product: {type: mongoose.Schema.Types.ObjectId, ref:'Product'},
            quantity: Number,
            price: Number
        }
    ],
    totalAmount: Number,
    pstatus: {
        type: String,
        enum: ['pending', 'processing', 'completed', 'cancelled'],
        default: 'pending'
    },
    createdAt: {type: Date, default: Date.now}
});

module.exports = mongoose.model('Order',orderSchema);