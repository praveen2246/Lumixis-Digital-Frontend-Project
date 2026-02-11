import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-content">
                <h1 className="hero-title animate-fade-in">
                    Unlock the Future of <span className="gradient-text">Business Intelligence</span>
                </h1>
                <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    We provide cutting-edge digital solutions that empower your brand to lead, innovate, and thrive in a competitive market.
                </p>
                <div className="hero-actions animate-fade-in" style={{ animationDelay: '0.4s' }}>
                    <Link to="/services">
                        <button className="primary-btn lg">Explore Services</button>
                    </Link>
                    <Link to="/portfolio">
                        <button className="secondary-btn glass">Our Portfolio</button>
                    </Link>
                </div>
            </div>
            <div className="hero-background-effects">
                <div className="glow-sphere sphere-1"></div>
                <div className="glow-sphere sphere-2"></div>
            </div>
        </section>
    );
};

export default Hero;
