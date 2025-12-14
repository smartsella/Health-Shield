const mongoose = require('mongoose');

const FoodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['good', 'bad'],
        required: true
    },
    category: {
        type: String,
        required: true, 
        enum: ['Vegetable', 'Fruit', 'Dairy', 'Grain', 'Protein', 'Drink', 'Fast Food', 'Snack', 'Other'],
        default: 'Other'
    },
    description: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String,
        required: true
    },
    benefits: [String],
    risks: [String]
}, { timestamps: true });

module.exports = mongoose.model('Food', FoodSchema);
