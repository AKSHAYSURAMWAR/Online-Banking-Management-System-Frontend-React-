import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/MainDashboard.css'

function MainDashboard() {
const slides = [
        {
            title: "Banking Made Simple, Secure & Smart.",
            description: "Your financial journey deserves a trusted banking partner.",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85"
        },
        {
            title: "Save Today. Build Your Tomorrow.",
            description: "Make your savings goals a reality with convenient banking services.",
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1800&q=85"
        },
        {
            title: "Banking That Moves With You.",
            description: "Manage your money with convenient digital banking facilities.",
            image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85"
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    // Automatic image slider
    useEffect(() => {

        const interval = setInterval(() => {

            setCurrentSlide(prev =>
                (prev + 1) % slides.length
            );

        }, 5000);

        return () => clearInterval(interval);

    }, []);

    const nextSlide = () => {
        setCurrentSlide(prev =>
            (prev + 1) % slides.length
        );
    };

    const previousSlide = () => {
        setCurrentSlide(prev =>
            (prev - 1 + slides.length) % slides.length
        );
    };

    return (

        <div className="main-dashboard">

            {/* ================= HEADER ================= */}

            <header className="main-header">

                <div className="header-container">

                    {/* Bank Logo */}

                    <Link to="/" className="bank-logo">

                        <div className="logo-box">
                            CJC
                        </div>

                        <div className="bank-name">
                            <h2>CJC BANK</h2>
                            <span>PRIVATE LIMITED</span>
                        </div>

                    </Link>


                    {/* Navigation */}

                    <nav className="main-nav">

                        <a href="#home">Home</a>

                        <a href="#about">About Us</a>

                        <a href="#services">Services</a>

                        <a href="#why-us">Why Choose Us</a>

                        <a href="#contact">Contact</a>

                    </nav>


                    {/* Login and Register */}

                    <div className="header-buttons">

                        <Link to="/login" className="login-btn">
                            Login
                        </Link>

                        <Link to="/register" className="register-btn">
                            Register
                        </Link>

                    </div>

                </div>

            </header>


            {/* ================= IMAGE SLIDER ================= */}

            <section className="hero-slider" id="home">

                <img
                    key={currentSlide}
                    src={slides[currentSlide].image}
                    alt="CJC Bank promotional banner"
                    className="hero-image"
                />

                <div className="hero-overlay"></div>

                <div className="hero-content">

                    <span className="hero-label">
                        WELCOME TO CJC BANK
                    </span>

                    <h1>
                        {slides[currentSlide].title}
                    </h1>

                    <p>
                        {slides[currentSlide].description}
                    </p>

                    <div className="hero-buttons">

                        <Link to="/register" className="hero-primary">
                            Open New Account
                        </Link>

                        <Link to="/login" className="hero-secondary">
                            Internet Banking
                        </Link>

                    </div>

                </div>


                {/* Slider Controls */}

                <button
                    className="slider-arrow previous"
                    onClick={previousSlide}
                    aria-label="Previous slide"
                >
                    &#10094;
                </button>

                <button
                    className="slider-arrow next"
                    onClick={nextSlide}
                    aria-label="Next slide"
                >
                    &#10095;
                </button>


                {/* Slider Dots */}

                <div className="slider-dots">

                    {slides.map((slide, index) => (

                        <button
                            key={index}
                            className={
                                currentSlide === index ? 'dot active-dot' : 'dot'
                            }
                            onClick={() => setCurrentSlide(index)}
                            aria-label={`Show slide ${index + 1}`}
                        />

                    ))}

                </div>

            </section>


            {/* ================= QUICK INFORMATION ================= */}

            <section className="quick-info">

                <div>
                    <span>₹</span>
                    <h3>Easy Banking</h3>
                    <p>Simple banking services</p>
                </div>

                <div>
                    <span>↔</span>
                    <h3>Fast Transactions</h3>
                    <p>Convenient money transfers</p>
                </div>

                <div>
                    <span>♧</span>
                    <h3>Customer First</h3>
                    <p>Banking focused on you</p>
                </div>

                <div>
                    <span>✓</span>
                    <h3>Secure Banking</h3>
                    <p>Security-conscious services</p>
                </div>

            </section>


            {/* ================= ABOUT US ================= */}

            <section className="about-section" id="about">

                <div className="about-image">

                    <img
                        src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85"
                        alt="Modern banking office"
                    />

                </div>

                <div className="about-content">

                    <span className="section-label">
                        ABOUT CJC BANK
                    </span>

                    <h2>
                        Banking Designed Around Your Needs
                    </h2>

                    <p>
                        At CJC Bank Pvt. Limited, our focus is to make
                        everyday banking simple and convenient.

                        Explore our banking platform to manage your
                        account, deposits, withdrawals and transactions.
                    </p>

                    <Link to="/register" className="section-button">
                        Get Started →
                    </Link>

                </div>

            </section>


            {/* ================= SERVICES ================= */}

            <section className="services-section" id="services">

                <div className="section-heading">

                    <span className="section-label">
                        OUR SERVICES
                    </span>

                    <h2>Banking Services For You</h2>

                    <p>
                        Discover our convenient banking facilities.
                    </p>

                </div>


                <div className="services-grid">

                    <div className="service-card">

                        <div className="service-icon">₹</div>

                        <h3>Savings Account</h3>

                        <p>
                            Manage your savings and keep track
                            of your account balance.
                        </p>

                        <Link to="/register">Know More →</Link>

                    </div>


                    <div className="service-card">

                        <div className="service-icon">▣</div>

                        <h3>Current Account</h3>

                        <p>
                            Explore current account facilities
                            for your banking needs.
                        </p>

                        <Link to="/register">Know More →</Link>

                    </div>


                    <div className="service-card">

                        <div className="service-icon">↔</div>

                        <h3>Money Transfer</h3>

                        <p>
                            Transfer funds conveniently
                            through your banking portal.
                        </p>

                        <Link to="/login">Know More →</Link>

                    </div>


                    <div className="service-card">

                        <div className="service-icon">▤</div>

                        <h3>Transaction History</h3>

                        <p>
                            View your account transactions
                            and track your banking activity.
                        </p>

                        <Link to="/login">Know More →</Link>

                    </div>

                </div>

            </section>


            {/* ================= WHY CHOOSE US ================= */}

            <section className="why-section" id="why-us">

                <div className="why-content">

                    <span className="section-label">
                        WHY CJC BANK
                    </span>

                    <h2>
                        Your Banking, Your Convenience
                    </h2>

                    <p>
                        Enjoy a convenient banking experience
                        with easy-to-use digital services.
                    </p>

                </div>


                <div className="why-grid">

                    <div className="why-card">
                        <h3>01. Convenient Access</h3>
                        <p>
                            Access your banking dashboard
                            whenever you need it.
                        </p>
                    </div>

                    <div className="why-card">
                        <h3>02. Easy Transactions</h3>
                        <p>
                            Manage deposits and withdrawals
                            through a simple interface.
                        </p>
                    </div>

                    <div className="why-card">
                        <h3>03. Account Management</h3>
                        <p>
                            View and manage your personal
                            banking information.
                        </p>
                    </div>

                </div>

            </section>


            {/* ================= CONTACT SECTION ================= */}

            <section className="contact-section" id="contact">

                <h2>Ready to Start Your Banking Journey?</h2>

                <p>
                    Create your account and explore
                    the CJC Bank customer portal.
                </p>

                <Link to="/register">
                    Open an Account
                </Link>

            </section>


            {/* ================= FOOTER ================= */}

            <footer className="main-footer">

                <div className="footer-container">


                    <div className="footer-about">

                        <div className="bank-logo footer-logo">

                            <div className="logo-box">
                                CJC
                            </div>

                            <div className="bank-name">
                                <h2>CJC BANK</h2>
                                <span>PRIVATE LIMITED</span>
                            </div>

                        </div>

                        <p>
                            CJC Bank Pvt. Limited.
                            Your banking platform for
                            convenient account management
                            and digital banking services.
                        </p>

                    </div>


                    <div className="footer-links">

                        <h3>Quick Links</h3>

                        <a href="#home">Home</a>

                        <a href="#about">About Us</a>

                        <a href="#services">Our Services</a>

                        <a href="#contact">Contact Us</a>

                    </div>


                    <div className="footer-links">

                        <h3>Customer Services</h3>

                        <Link to="/login">Customer Login</Link>

                        <Link to="/register">Register</Link>

                        <Link to="/login">Account Details</Link>

                        <Link to="/login">Internet Banking</Link>

                    </div>


                    <div className="footer-links">

                        <h3>Legal Information</h3>

                        <a href="#contact">Privacy Policy</a>

                        <a href="#contact">Terms & Conditions</a>

                        <a href="#contact">Security Guidelines</a>

                    </div>

                </div>


                <div className="footer-bottom">

                    <p>
                        © 2026 CJC Bank Pvt. Limited.
                        All Rights Reserved.
                    </p>

                    <p>
                        Designed for a better banking experience.
                    </p>

                </div>

            </footer>

        </div>
    );
}

export default MainDashboard