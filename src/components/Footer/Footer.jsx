import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
    const footerRef = useRef(null)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible')
                    }
                })
            },
            { threshold: 0.2 }
        )

        const elements = footerRef.current?.querySelectorAll('.reveal')
        elements?.forEach(el => observer.observe(el))

        return () => observer.disconnect()
    }, [])

    const handleCopyEmail = () => {
        navigator.clipboard.writeText('thinktivitymedia01@gmail.com');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }

    const navigationLinks = [
        { label: 'Home', path: '/' },
        { label: 'About Us', path: '/about' },
        { label: 'Services', path: '/services' },
        { label: 'For Brands', path: '/for-brands' },
        { label: 'For Influencers', path: '/for-influencers' },
        { label: 'Our Work / Campaigns', path: '/campaigns' },
        { label: 'Contact Us', path: '/contact' }
    ]

    return (
        <footer className="footer" ref={footerRef}>
            <div className="container footer-container reveal">
                
                {/* Top Section */}
                <div className="footer-top">
                    <div className="footer-top-left">
                        <div className="footer-brand-block">
                            <span className="footer-brand-title">Thinktivity Media</span>
                            <span className="footer-tagline">Strategy • Creativity • Impact</span>
                        </div>
                        <p className="footer-desc">
                            Premier influencer marketing agency empowering brands and creators with data-driven strategy and impactful storytelling.
                        </p>
                        <div className="footer-actions">
                            <button onClick={handleCopyEmail} className="footer-btn footer-btn-outline" aria-label="Copy email address">
                                <i className={copied ? "ri-check-line" : "ri-mail-line"}></i> {copied ? "Email Copied!" : "thinktivitymedia01@gmail.com"}
                            </button>
                            <div className="footer-socials">
                                <a href="https://www.instagram.com/thinktivity.media/" target="_blank" rel="noopener noreferrer" className="social-circle" aria-label="Thinktivity Media Instagram">
                                    <i className="ri-instagram-line"></i>
                                </a>
                                <a href="mailto:thinktivitymedia01@gmail.com" className="social-circle" aria-label="Send email to Thinktivity Media">
                                    <i className="ri-mail-send-line"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="footer-top-right">
                        <span className="footer-nav-heading mono">Navigation</span>
                        <ul className="footer-nav-list">
                            {navigationLinks.map(link => (
                                <li key={link.path}>
                                    <Link to={link.path} className="footer-nav-link">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="footer-divider"></div>

                {/* Bottom Section */}
                <div className="footer-bottom">
                    <p className="footer-copyright">© 2026 Thinktivity Media. All rights reserved.</p>
                    <div className="footer-badges">
                        <span className="footer-badge">
                            <span className="badge-label mono">AGENCY</span> Influencer Marketing
                        </span>
                        <span className="footer-badge">
                            <span className="badge-label mono">TAGLINE</span> Strategy • Creativity • Impact
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
