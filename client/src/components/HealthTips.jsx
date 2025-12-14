import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tips = [
    "Drink at least 8 glasses of water daily to stay hydrated.",
    "Include variety of colors in your diet to ensure diverse nutrients.",
    "Limit processed sugars and opt for natural sweetness from fruits.",
    "Chew your food slowly to improve digestion and nutrient absorption.",
    "Eat a protein-rich breakfast to maintain energy levels throughout the day."
];

const HealthTips = () => {
    const [currentTip, setCurrentTip] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTip((prev) => (prev + 1) % tips.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="health-tips-card">
            <h3>💡 Daily Health Wisdom</h3>
            <div className="tip-container">
                <AnimatePresence mode='wait'>
                    <motion.p
                        key={currentTip}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.5 }}
                        className="tip-text"
                    >
                        "{tips[currentTip]}"
                    </motion.p>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default HealthTips;
