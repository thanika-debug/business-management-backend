const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {type: String, rquired: true, unique: true},
    password: {type: String, rquired: true},
    role: {type: String, enum:['admin', 'manager','saff'], default: 'staff'},
});

module.exports = mongoose.model('User', userSchema);