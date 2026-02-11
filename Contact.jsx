import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import SEO from '../../components/Navigation/SEO';
import { SITE_CONFIG } from '../../utils/constants';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateForm = () => {
        if (!formData.name.trim()) return "Name is required.";
        if (!formData.email.match(/^[\w-\\.]+@([\w-]+\.)+[\w-]{2,4}$/)) return "Invalid email address.";
        if (formData.message.length < 10) return "Message must be at least 10 characters.";
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const error = validateForm();
        if (error) {
            setStatus({ type: 'error', message: error });
            return;
        }

        setIsSubmitting(true);
        setStatus({ type: 'info', message: 'Sending message...' });

        // Simulated API call
        setTimeout(() => {
            setIsSubmitting(false);
            setStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
            setFormData({ name: '', email: '', message: '' });
        }, 2000);
    };

    return (
        <main className="page-contact" id="main-content" role="main">
            <SEO
                title="Contact Us"
                description="Get in touch with the Lumixis team. Let's discuss your next digital transformation project."
            />
            <Header />
            <section className="section-padding container" style={{ marginTop: '100px' }}>
                <div className="section-header animate-fade-in">
                    <h1 className="section-title">Get in <span className="gradient-text">Touch</span></h1>
                    <p className="section-subtitle">Let's build something extraordinary together.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginTop: '2rem' }}>
                    <div className="glass" style={{ padding: '2.5rem' }}>
                        <h3 id="form-heading">Send a Message</h3>
                        <form
                            onSubmit={handleSubmit}
                            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}
                            aria-labelledby="form-heading"
                        >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="name" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Full Name</label>
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Enter your name"
                                    className="glass"
                                    style={{ padding: '1rem', border: '1px solid var(--glass-border)', color: 'white' }}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    aria-required="true"
                                />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="email" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email Address</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    className="glass"
                                    style={{ padding: '1rem', border: '1px solid var(--glass-border)', color: 'white' }}
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    aria-required="true"
                                />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="message" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Your Message</label>
                                <textarea
                                    id="message"
                                    placeholder="How can we help?"
                                    className="glass"
                                    style={{ padding: '1rem', border: '1px solid var(--glass-border)', color: 'white', minHeight: '150px' }}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    aria-required="true"
                                ></textarea>
                            </div>

                            {status.message && (
                                <p style={{
                                    color: status.type === 'error' ? 'var(--accent)' : status.type === 'success' ? '#10b981' : 'var(--primary)',
                                    fontSize: '0.9rem',
                                    fontWeight: '500'
                                }} role="alert">
                                    {status.message}
                                </p>
                            )}

                            <button
                                className="primary-btn"
                                type="submit"
                                disabled={isSubmitting}
                                aria-busy={isSubmitting}
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Request'}
                            </button>
                        </form>
                    </div>
                    <div className="glass" style={{ padding: '2.5rem' }}>
                        <h3>Contact Information</h3>
                        <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <h4 style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>Global Headquarters</h4>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>{SITE_CONFIG.address}</p>
                            </div>
                            <div>
                                <h4 style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>Electronic Contact</h4>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>{SITE_CONFIG.email}</p>
                                <p style={{ color: 'var(--text-secondary)' }}>{SITE_CONFIG.phone}</p>
                            </div>
                            <div style={{ marginTop: '1rem' }}>
                                <h4 style={{ color: 'var(--primary)', fontSize: '1.1rem' }}>Business Hours</h4>
                                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Monday - Friday: 9:00 AM - 6:00 PM PST</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="glass" style={{ marginTop: '3rem', overflow: 'hidden', height: '400px', width: '100%', position: 'relative' }}>
                    {/* Enhanced Map Placeholder */}
                    <div style={{
                        width: '100%',
                        height: '100%',
                        background: 'url("https://api.mapbox.com/styles/v1/mapbox/dark-v10/static/-122.0838,37.3861,12,0/1200x400?access_token=placeholder") no-repeat center/cover',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexDirection: 'column',
                        backgroundColor: 'rgba(15, 23, 42, 0.8)',
                    }}>
                        <div className="glass" style={{ padding: '2rem', textAlign: 'center', border: '1px solid var(--primary)', backdropFilter: 'blur(8px)' }}>
                            <h3 className="gradient-text" style={{ marginBottom: '0.5rem' }}>Global Presence</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{SITE_CONFIG.address}</p>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE_CONFIG.address)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="primary-btn"
                                style={{ display: 'inline-block' }}
                            >
                                Open in Google Maps
                            </a>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </main>
    );
};

export default Contact;
