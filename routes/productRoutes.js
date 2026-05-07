const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, async (req, res)=> {
    const products = await Product.find().sort({ createdAt: -1});
    res.json(products);
});
router.post('/', auth, async (req, res)=> {
    try {
        const product = new Product(req.body);
        await product.save();
        res.json(product);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
});
router.put('/:id', auth, async (req, res)=> {
    const product = await Product.findByIdAndUpdate(
        req.params.id, req.body, {new:true}
    );
});
router.delete('/:id', auth, async (req, res)=> {
    await Product.findByIdAndDelete(req.params.id);
    res.json({message: 'Product deleted'});
});

module.exports = router;