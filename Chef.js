const mongoose = require('mongoose');
const chefSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bio: String,
  menu: [
    {
      title: String,
      description: String,
      price: Number,
      imageUrl: String
    }
  ]
}, { timestamps: true });
module.exports = mongoose.model('Chef', chefSchema);
