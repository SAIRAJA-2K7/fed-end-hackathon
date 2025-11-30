const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  location: { type: String },
  citizenEmail: { type: String },
  status: { type: String, enum: ['pending','in-progress','resolved'], default: 'pending' },
  priority: { type: String, enum: ['low','medium','high'], default: 'medium' },
  category: { type: String },
  photoUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
