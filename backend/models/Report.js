const mongoose = require('mongoose');
const reportSchema = new mongoose.Schema({
  title: String,
  description: String,
  location: String,
  citizenEmail: String,
  status: { type: String, enum: ['pending','in-progress','resolved'], default: 'pending' },
  priority: { type: String, enum: ['low','medium','high'], default: 'medium' },
  category: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Report', reportSchema);
