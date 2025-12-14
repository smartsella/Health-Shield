import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import HealthTips from '../components/HealthTips';
import NutritionalInfo from '../components/NutritionalInfo';
import Testimonials from '../components/Testimonials';

const Dashboard = () => {
    const [foods, setFoods] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        fetchFoods();
    }, [navigate]);

    const fetchFoods = async () => {
        try {
            // Using a public API for demo purposes if backend fails or is empty, 
            // but for now keeping the local one as primary.
            // In a real fix, we might want to ensure this endpoint returns data.
            const res = await axios.get('http://localhost:5000/api/food');
            setFoods(res.data);
        } catch (err) {
            console.error('Error fetching foods', err);
        }
    };

    const handleSeed = async () => {
        try {
            await axios.post('http://localhost:5000/api/food/seed');
            fetchFoods();
        } catch (err) {
            console.error('Error seeding data');
        }
    };

    return (
        <div className="dashboard-container">
            <HeroSection />
            
            <div className="dashboard-content-wrapper">
                <section className="info-section-grid">
                    <HealthTips />
                    <NutritionalInfo />
                </section>

                <div className="main-actions" style={{ display: 'flex', justifyContent: 'center', margin: '2rem 0' }}>
                    {foods.length === 0 && (
                        <button onClick={handleSeed} className="btn-primary" style={{ width: 'auto' }}>
                            Load Demo Data (Seed)
                        </button>
                    )}
                </div>

                {['Vegetable', 'Fruit', 'Drink', 'Fast Food', 'Other'].map(category => {
                    const categoryFoods = foods.filter(f => f.category === category || (!f.category && category === 'Other' && !['Vegetable', 'Fruit', 'Drink', 'Fast Food'].includes(f.type))); // Fallback for old data if needed
                    if (categoryFoods.length === 0) return null;

                    return (
                        <section className="food-section" key={category} id={category.toLowerCase()}>
                            <h2 className="section-title">
                                {category}s
                            </h2>
                            <div className="food-grid">
                                {categoryFoods.map(food => (
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        key={food._id} 
                                        className="food-card"
                                    >
                                        <div className="card-image-container">
                                            <img src={food.imageUrl || "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500"} alt={food.name} className="food-image" />
                                            <span className={`card-badge ${food.type === 'good' ? 'badge-good' : 'badge-bad'}`}>
                                                {food.type === 'good' ? 'Recommended' : 'Avoid'}
                                            </span>
                                        </div>
                                        <div className="food-content">
                                            <h3 className="food-title">{food.name}</h3>
                                            <p className="food-desc">{food.description}</p>
                                            <div className="food-details">
                                                <strong>{food.type === 'good' ? 'Benefits:' : 'Risks:'}</strong>
                                                <ul>
                                                    {(food.type === 'good' ? food.benefits : food.risks).map((item, i) => <li key={i}>{item}</li>)}
                                                </ul>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    );
                })}

                <Testimonials />
            </div>
        </div>
    );
};

export default Dashboard;
