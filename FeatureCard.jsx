import React from 'react';
import { TrendingUp, Cloud, Figma, HelpCircle, Cpu, Shield, Database } from 'lucide-react';
import './FeatureCard.css';

const FeatureCard = ({ title, description, icon }) => {
    // Map icon names to components for better tree-shaking
    const iconsMap = {
        'TrendingUp': TrendingUp,
        'Cloud': Cloud,
        'Figma': Figma,
        'Cpu': Cpu,
        'Shield': Shield,
        'Database': Database,
        'HelpCircle': HelpCircle
    };

    const IconComponent = iconsMap[icon] || HelpCircle;

    return (
        <div className="feature-card glass hover-lift">
            <div className="feature-icon-wrapper">
                <IconComponent size={24} color="var(--primary)" />
            </div>
            <h3 className="feature-title">{title}</h3>
            <p className="feature-description">{description}</p>
            <a href="#" className="feature-link">Learn More →</a>
        </div>
    );
};

export default FeatureCard;
