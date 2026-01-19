const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    email : String,
    password: String,
    securityCode: String
});

module.exports = mongoose.model('Admin', adminSchema);

