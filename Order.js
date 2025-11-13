const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  chef: { type: mongoose.Schema.Types.ObjectId, ref: 'Chef', required: true },
  items: [{
    title: String,
    price: Number,
    qty: Number
  }],
  total: Number,
  status: { type: String, enum: ['placed','confirmed','preparing','out-for-delivery','delivered','cancelled'], default: 'placed' },
  stripePaymentIntentId: String
}, { timestamps: true });
module.exports = mongoose.model('Order', orderSchema);
