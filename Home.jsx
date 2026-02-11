import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Hero from '../../components/Hero/Hero';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import SEO from '../../components/Navigation/SEO';
import { SERVICES } from '../../utils/constants';
import './Home.css';

const Home = () => {
    return (
        <main className="page-home" id="main-content" role="main">
            <SEO
                title="Home"
                description="Elevating Brands through Innovation and Modern Technology. High-performance web solutions for global enterprises."
            />
            <Header />
            <Hero />

            <section className="section-padding container">
                <div className="section-header">
                    <h2 className="section-title">Our Core <span className="gradient-text">Excellence</span></h2>
                    <p className="section-subtitle">We deliver premium digital experiences that define the future of technology.</p>
                </div>
                <div className="services-grid">
                    {SERVICES.map(service => (
                        <FeatureCard
                            key={service.id}
                            title={service.title}
                            description={service.description}
                            icon={service.icon}
                        />
                    ))}
                </div>
            </section>

            <section className="section-padding container">
                <div className="section-header">
                    <h2 className="section-title">Client <span className="gradient-text">Voices</span></h2>
                    <p className="section-subtitle">Real stories from businesses transformed by our digital expertise.</p>
                </div>
                <div className="services-grid">
                    {[
                        { name: "Sarah Johnson", role: "CEO, InnovateX", text: "Lumixis completely redefined our digital presence. Their attention to detail and design is unmatched." },
                        { name: "Marcus Chen", role: "Founder, Zenith", text: "The performance and scalability of the solutions provided are extraordinary. A true partner in growth." },
                        { name: "Elena Rodriguez", role: "CTO, Spark", text: "Seamless integration and a stunning premium aesthetic. They delivered exactly what we needed." }
                    ].map((t, i) => (
                        <div key={i} className="glass" style={{ padding: '2rem', borderRadius: '24px' }}>
                            <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>"{t.text}"</p>
                            <h4 style={{ color: 'var(--primary)' }}>{t.name}</h4>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{t.role}</p>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default Home;
