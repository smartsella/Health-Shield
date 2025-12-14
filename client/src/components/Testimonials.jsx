import React from 'react';

const Testimonials = () => {
    const reviews = [
        { name: "Sarah J.", text: "Health Shield changed how I view my daily meals. Highly recommended!", role: "Nutritionist" },
        { name: "Mike T.", text: "Simple, effective, and beautiful interface. Use it every day.", role: "Fitness Coach" },
        { name: "Emily R.", text: "Love the food good/bad breakdown. So easy to understand.", role: "Student" }
    ];

    return (
        <div className="testimonials-section">
            <h3>Community Stories</h3>
            <div className="testimonials-grid">
                {reviews.map((review, i) => (
                    <div key={i} className="testimonial-card">
                        <p className="testimonial-text">"{review.text}"</p>
                        <div className="testimonial-author">
                            <strong>{review.name}</strong>
                            <span>{review.role}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;
