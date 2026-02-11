import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
import { SITE_CONFIG, NAV_LINKS } from '../../utils/constants';

const Footer = () => {
    return (
        <footer className="footer glass" role="contentinfo">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h2 className="gradient-text">{SITE_CONFIG.name}</h2>
                    <p>{SITE_CONFIG.tagline}</p>
                </div>
                <nav className="footer-links" aria-label="Footer Quick Links">
                    <h4>Quick Links</h4>
                    <ul>
                        {NAV_LINKS.map(link => (
                            <li key={link.path}><Link to={link.path} aria-label={`Navigate to ${link.name}`}>{link.name}</Link></li>
                        ))}
                    </ul>
                </nav>
                <div className="footer-contact">
                    <h4>Contact Us</h4>
                    <p>{SITE_CONFIG.address}</p>
                    <p>{SITE_CONFIG.email}</p>
                    <p>{SITE_CONFIG.phone}</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
