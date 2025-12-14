import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
    return (
        <div className="hero-section" style={{ 
            backgroundImage: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=1920')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}>
            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="hero-content"
            >
                <h1>Eat Smart. Live Strong.</h1>
                <p>Your personal assistant for making better food choices and understanding nutrition.</p>
                <div className="hero-stats">
                    <div className="stat">
                        <span>100+</span>
                        <label>Foods Analyzed</label>
                    </div>
                    <div className="stat">
                        <span>50+</span>
                        <label>Health Tips</label>
                    </div>
                    <div className="stat">
                        <span>24/7</span>
                        <label>Guide Access</label>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default HeroSection;
