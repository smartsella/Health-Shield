import React from 'react';

const NutritionalInfo = () => {
    return (
        <div className="info-card">
            <h3>🍎 Nutrition Facts 101</h3>
            <div className="nutrition-grid">
                <div className="nutrition-item">
                    <span className="nutrient-icon">💪</span>
                    <h4>Protein</h4>
                    <p>Building block for muscles. Found in eggs, meat, legumes.</p>
                </div>
                <div className="nutrition-item">
                    <span className="nutrient-icon">🍞</span>
                    <h4>Carbs</h4>
                    <p>Primary energy source. Choose complex carbs like oats and quinoa.</p>
                </div>
                <div className="nutrition-item">
                    <span className="nutrient-icon">🥑</span>
                    <h4>Fats</h4>
                    <p>Essential for brain health. Opt for avocados, nuts, and olive oil.</p>
                </div>
                <div className="nutrition-item">
                    <span className="nutrient-icon">🥕</span>
                    <h4>Fiber</h4>
                    <p>Aids digestion. High in vegetables, fruits, and whole grains.</p>
                </div>
            </div>
        </div>
    );
};

export default NutritionalInfo;
