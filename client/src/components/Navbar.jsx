import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    Health<span style={{ color: 'var(--success)' }}>Shield</span>
                </Link>
                <div className="nav-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <a href="#about" className="nav-link">About</a>
                    <a href="#contact" className="nav-link">Contact</a>
                    <div className="nav-item dropdown">
                        <span className="nav-link">More ▾</span>
                        <div className="dropdown-content">
                            <Link to="/profile">Profile</Link>
                            <Link to="/settings">Settings</Link>
                        </div>
                    </div>

                    {token ? (
                        <button onClick={handleLogout} className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', marginLeft: '1rem' }}>
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/register" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', marginLeft: '1rem' }}>
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
