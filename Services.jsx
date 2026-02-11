import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import FeatureCard from '../../components/FeatureCard/FeatureCard';
import SEO from '../../components/Navigation/SEO';
import { SERVICES } from '../../utils/constants';

const Services = () => {
    return (
        <main className="page-services" id="main-content" role="main">
            <SEO
                title="Services"
                description="Revolutionary digital services for the modern enterprise. Cloud solutions, AI integration, and high-performance web engineering."
            />
            <Header />
            <section className="section-padding container" style={{ marginTop: '100px' }}>
                <div className="section-header animate-fade-in">
                    <h1 className="section-title">Revolutionizing <span className="gradient-text">Industries</span></h1>
                    <p className="section-subtitle">Discover our comprehensive suite of high-end digital services tailored for global enterprises.</p>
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
                    {/* Adding more dummy services for visual depth */}
                    <FeatureCard icon="Cpu" title="AI Integration" description="Harness the power of machine learning to automate and optimize." />
                    <FeatureCard icon="Shield" title="Cyber Security" description="Protecting your digital assets with state-of-the-art security protocols." />
                    <FeatureCard icon="Database" title="Blockchain" description="Transparent and secure decentralized solutions for the modern web." />
                </div>
            </section>
            <Footer />
        </main>
    );
};

export default Services;
