import React from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import SEO from '../../components/Navigation/SEO';

const About = () => {
    const team = [
        { name: 'Alex Rivers', role: 'Chief Visionary', bio: 'Expert in digital strategy and brand transformation.' },
        { name: 'Jordan Hayes', role: 'Technical Director', bio: 'Architecture specialist with 15+ years experience.' },
        { name: 'Sasha Grey', role: 'Design Lead', bio: 'Award-winning UI/UX designer focused on accessibility.' },
        { name: 'Lee Morgan', role: 'Operations', bio: 'Ensuring seamless project delivery across global teams.' },
    ];

    return (
        <main className="page-about" id="main-content" role="main">
            <SEO
                title="About Us"
                description="Learn about the legacy and visionaries behind Lumixis Digital. Our mission is to bridge complex engineering and human design."
            />
            <Header />
            <section className="section-padding container" style={{ marginTop: '100px' }}>
                <div className="section-header animate-fade-in">
                    <h1 className="section-title">Our <span className="gradient-text">Legacy</span></h1>
                    <p className="section-subtitle">A team of visionaries, designers, and engineers dedicated to digital excellence.</p>
                </div>

                <div className="glass" style={{ padding: '3rem', margin: '2rem 0' }}>
                    <h2 className="gradient-text">Innovation-First Approach</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '1.5rem', fontSize: '1.1rem' }}>
                        Founded in 2020, Lumixis has been at the forefront of digital transformation. We believe that technology should be as beautiful as it is functional. Our mission is to bridge the gap between complex engineering and human-centric design. We don't just build products; we craft experiences that resonate.
                    </p>
                </div>

                <div className="section-header" style={{ marginTop: '6rem' }}>
                    <h2 className="section-title">Meet the <span className="gradient-text">Architects</span></h2>
                    <p className="section-subtitle">The brilliant minds behind our most successful transformations.</p>
                </div>

                <div className="services-grid">
                    {team.map((member, i) => (
                        <div key={i} className="feature-card glass hover-lift" style={{ textAlign: 'center' }}>
                            <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--bg-glass)', margin: '0 auto 1.5rem', border: '2px solid var(--primary)' }}></div>
                            <h3>{member.name}</h3>
                            <p style={{ color: 'var(--primary)', fontWeight: '600', marginBottom: '1rem' }}>{member.role}</p>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{member.bio}</p>
                        </div>
                    ))}
                </div>
            </section>
            <Footer />
        </main>
    );
};

export default About;
