const mongoose = require('mongoose');

const sliderSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    image: {
        type: String, 
        required: true
    },
    link: {
        type: String,
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin',
        required: true
    },
}, { timestamps: true });

const Slider = mongoose.model('Sliders', sliderSchema);
module.exports = Slider;