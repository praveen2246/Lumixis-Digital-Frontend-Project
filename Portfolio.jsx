import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import SEO from '../../components/Navigation/SEO';
import './Portfolio.css';

const Portfolio = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const projects = [
        {
            id: 1,
            title: 'Nova Fintech',
            category: 'Web App',
            image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 2,
            title: 'Aura E-Commerce',
            category: 'E-Commerce',
            image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 3,
            title: 'Zenith CRM',
            category: 'Enterprise',
            image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 4,
            title: 'Lumina Dashboard',
            category: 'UI/UX',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 5,
            title: 'NextGen Mobile',
            category: 'Mobile',
            image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800'
        },
        {
            id: 6,
            title: 'DataPulse Analytics',
            category: 'Enterprise',
            image: 'https://placehold.co/800x450/0f172a/6366f1?text=Data+Analytics'
        },
    ];

    const categories = ['All', 'Web App', 'E-Commerce', 'Enterprise', 'UI/UX', 'Mobile'];

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <main className="page-portfolio" id="main-content" role="main">
            <SEO
                title="Portfolio"
                description="Explore our iconic digital creations. High-impact case studies in Fintech, E-Commerce, and Enterprise software."
            />
            <Header />
            <section className="section-padding container" style={{ marginTop: '100px' }}>
                <div className="section-header animate-fade-in">
                    <h1 className="section-title">Our Iconic <span className="gradient-text">Creations</span></h1>
                    <p className="section-subtitle">Excellence in execution. A showcase of our most impactful digital transformations.</p>
                </div>

                <div className="portfolio-filters-container">
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={activeCategory === cat ? 'primary-btn' : 'secondary-btn glass'}
                                style={{ padding: '0.6rem 1.2rem', borderRadius: '12px', fontSize: '0.9rem', whiteSpace: 'nowrap' }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="services-grid">
                    {filteredProjects.map(project => (
                        <div key={project.id} className="feature-card glass hover-lift animate-fade-in portfolio-card">
                            <div className="portfolio-img-container">
                                <img
                                    src={project.image}
                                    alt={`${project.title} Preview`}
                                    className="portfolio-img"
                                    loading="lazy"
                                />
                            </div>
                            <span className="portfolio-category gradient-text">{project.category}</span>
                            <h3>{project.title}</h3>
                        </div>
                    ))}
                </div>
            </section>
            <Footer />
        </main>
    );
};

export default Portfolio;
