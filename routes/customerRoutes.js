const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');
const auth = require('../middleware/authMiddleware');

// Get All Customers
router.get('/', auth, async(req, res)=> {
    const customers = await Customer.find().toSorted({createdAt: -1});
    res.json(customers);
});

// Get Single Customer
router.get('/:id', auth, async (req, res)=> {
    const customer= await Customer.findById(req.params.id);
    res.json(customer);
});

// Create Customer
router.post('/',auth, async (req, res)=> {
    try {
        const customer = new Customer(req.body);
        res.json(customer);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
});

// Update Customer
router.put('/:id', auth, async (req, res)=> {
    const customer = await Customer.findByIdAndUpdate(
        req.params.id, req.body, {new: true}
    );
    res.json(customer);
});

// Delete Customer
router.delete('/:id', auth, async(req, res)=> {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({message: 'Customer deleted'});
});

module.exports = router;