const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    location: {
        type: String,
        required: [true, 'Please add a location']
    },
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },
    sustainabilityScore: {
        type: Number,
        min: 1,
        max: 10,
        required: [true, 'Please add a sustainability score (1-10)']
    },
    activities: {
        type: [String],
        required: true
    },
    images: {
        type: [String], // Array of image URLs
        required: true
    },
    ecoRating: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Destination', destinationSchema);
