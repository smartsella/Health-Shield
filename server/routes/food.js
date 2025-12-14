const express = require('express');
const router = express.Router();
const Food = require('../models/Food');

// Get all foods
router.get('/', async (req, res) => {
    try {
        const foods = await Food.find();
        res.json(foods);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// Seed Initial Data (Temporary helper)
router.post('/seed', async (req, res) => {
    try {
        const sampleFoods = [
            {
                name: 'Broccoli',
                type: 'good',
                category: 'Vegetable',
                description: 'A nutrient-rich vegetable.',
                imageUrl: 'https://images.unsplash.com/photo-1459411621453-7debff8f8432?auto=format&fit=crop&q=80&w=1000',
                benefits: ['High in fiber', 'Vitamin C', 'Cancer fighting'],
                risks: []
            },
            {
                name: 'Sugary Soda',
                type: 'bad',
                category: 'Drink',
                description: 'High sugar content drink.',
                imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=1000',
                benefits: [],
                risks: ['Diabetes', 'Obesity', 'Tooth decay']
            },
            {
                name: 'Blueberries',
                type: 'good',
                category: 'Fruit',
                description: 'Antioxidant rich superfood.',
                imageUrl: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&q=80&w=1000',
                benefits: ['Brain health', 'Heart health', 'Antioxidants'],
                risks: []
            },
            {
                name: 'Processed Burger',
                type: 'bad',
                category: 'Fast Food',
                description: 'High fat and sodium fast food.',
                imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=1000',
                benefits: ['High calories (energy)'],
                risks: ['Heart disease', 'High cholesterol']
            },
            {
                name: 'Spinach',
                type: 'good',
                category: 'Vegetable',
                description: 'Leafy green rich in iron and vitamins.',
                imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=1000',
                benefits: ['Iron rich', 'Vitamin K', 'Eye health'],
                risks: []
            },
            {
                name: 'Apple',
                type: 'good',
                category: 'Fruit',
                description: 'Crunchy and sweet, keeps the doctor away.',
                imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=1000',
                benefits: ['Fiber', 'Vitamin C', 'Weight loss friendly'],
                risks: []
            },
            {
                name: 'Pizza',
                type: 'bad',
                category: 'Fast Food',
                description: 'Often high in grease, refined carbs and sodium.',
                imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1000',
                benefits: [],
                risks: ['Weight gain', 'High sodium']
            },
            {
                name: 'Carrots',
                type: 'good',
                category: 'Vegetable',
                description: 'Good for eyesight and tasty raw or cooked.',
                imageUrl: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=1000',
                benefits: ['Eye health', 'Beta carotene', 'Low calorie'],
                risks: []
            },
            {
                name: 'Banana',
                type: 'good',
                category: 'Fruit',
                description: 'High potassium source.',
                imageUrl: 'https://images.unsplash.com/photo-1603833665858-e61d17a8622e?auto=format&fit=crop&q=80&w=1000',
                benefits: ['Potassium', 'Energy boost', 'Digestive health'],
                risks: []
            },
             {
                name: 'French Fries',
                type: 'bad',
                category: 'Fast Food',
                description: 'Deep fried potatoes.',
                imageUrl: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&q=80&w=1000',
                benefits: [],
                risks: ['Trans fats', 'Acrylamide', 'Weight gain']
            }
        ];
        
        await Food.deleteMany({}); // Clear existing
        await Food.insertMany(sampleFoods);
        res.json({ msg: 'Foods seeded' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
