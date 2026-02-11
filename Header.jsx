import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Rocket } from 'lucide-react';
import ThemeToggle from '../Navigation/ThemeToggle';
import GlobalSearch from '../Navigation/GlobalSearch';
import './Header.css';
import { NAV_LINKS, SITE_CONFIG } from '../../utils/constants';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="header glass" role="banner">
            <div className="container header-content">
                <div className="logo">
                    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Rocket className="gradient-text" size={32} />
                        <span className="gradient-text">{SITE_CONFIG.name}</span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="navigation desktop-nav" aria-label="Main Navigation">
                    <ul className="nav-list">
                        {NAV_LINKS.map((link) => (
                            <li key={link.path} className="nav-item">
                                <Link to={link.path} className="nav-link" aria-label={`Go to ${link.name} page`}>{link.name}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="header-actions">
                    <GlobalSearch />
                    <div className="desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <ThemeToggle />
                        <Link to="/contact">
                            <button className="cta-button primary-btn" aria-label="Get a Quote">Get Started</button>
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle Menu"
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-navigation"
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Drawer */}
            <div
                id="mobile-navigation"
                className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''} glass`}
                aria-hidden={!isMobileMenuOpen}
            >
                <nav aria-label="Mobile Navigation">
                    <ul className="mobile-nav-list">
                        {NAV_LINKS.map((link) => (
                            <li key={link.path} className="mobile-nav-item">
                                <Link
                                    to={link.path}
                                    className="mobile-nav-link"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', padding: '0 2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <ThemeToggle />
                        </div>
                        <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                            <button className="primary-btn" style={{ width: '100%' }}>Get Started</button>
                        </Link>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
