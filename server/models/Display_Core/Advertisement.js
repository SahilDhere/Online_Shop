const mongoose = require('mongoose');

const advertisementSchema = new mongoose.Schema({
  brandName: { type: String, required: true },
  tagline: { type: String, required: true },
  description: { type: String },
  address: { type: String },
  phone: { type: String },
  image: { type: String, required: true },
  brandLogo: { type: String },
  link: { type: String, required: true },
  position: { 
    type: String, 
    enum: ['Home_Top', 'Home_Middle', 'Home_Left', 'Home_Right', 'Sidebar'], 
    default: 'Home_Top' 
  },
  active: { type: Boolean, default: true },
  stats: {
    views: { type: Number, default: 0 },
    clicks: { type: Number, default: 0 }
  },
  startDate: { type: Date, default: Date.now },
  endDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Advertisement', advertisementSchema);