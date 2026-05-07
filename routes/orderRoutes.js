const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middleware/authMiddleware');

// Get All Orders
router.get('/', auth, async(req, res) => {
    const order = await Order.find()
    .populate('customer', 'name email')
    .populate('products.product','name price')
    .sort({createdAt: -1});
    res.json(order);
});

// Create Order
router.post('/', auth, async(req, res) => {
    try {
        const order = new Order(req.body);
        await order.save();
        res.json(order);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
});

// Update Order Status
router.put('/:id', auth, async(req, res) => {
    const order = await Order.findByIdAndUpdate(
        req.params.id, req.body, {new: true}
    );
    res.json(order);
});
// router.get('/', auth, async(req, res) => {});

module.exports = router;