const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    from: String,
    to: String,
    cabType: String
});

module.exports = mongoose.model('Booking', bookingSchema);
