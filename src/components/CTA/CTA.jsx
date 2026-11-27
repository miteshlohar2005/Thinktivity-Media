import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './CTA.css';

function CTA() {
    const ctaRef = useRef(null);

    useEffect(() => {
        const cta = ctaRef.current;
        if (!cta) return;

        const handleMouseMove = (e) => {
            const rect = cta.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            cta.style.setProperty('--mouse-x', `${x}%`);
            cta.style.setProperty('--mouse-y', `${y}%`);
        };

        cta.addEventListener('mousemove', handleMouseMove);
        return () => cta.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section className="thin-cta" ref={ctaRef}>
            <div className="thin-cta-glow"></div>
            <div className="thin-cta-content">
                <div className="thin-cta-left">
                    <span className="thin-cta-status">
                        <span className="pulse-dot"></span>
                        Available for collaborations
                    </span>
                    <span className="thin-cta-text mono">Let's craft impactful creator campaigns</span>
                </div>
                
                <div className="thin-cta-buttons">
                    <Link to="/contact" className="btn btn-primary thin-cta-btn primary">
                        Connect With Us <i className="ri-arrow-right-line"></i>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default CTA;
