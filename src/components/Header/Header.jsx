import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Header.css'
import GlassSurface from '../GlassSurface'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    // Close menu on escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') setIsMenuOpen(false)
        }
        document.addEventListener('keydown', handleEscape)
        return () => document.removeEventListener('keydown', handleEscape)
    }, [])

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [isMenuOpen])

    const handleNavClick = () => {
        setIsMenuOpen(false)
    }

    const navItems = [
        { label: 'Home', path: '/' },
        { label: 'About Us', path: '/about' },
        { label: 'Services', path: '/services' },
        { label: 'For Brands', path: '/for-brands' },
        { label: 'For Influencers', path: '/for-influencers' },
        { label: 'Our Work', path: '/campaigns' }
    ]

    return (
        <>
            <GlassSurface
                className="header"
                width="min(1240px, 94%)"
                height="auto"
                borderRadius={40}
                borderWidth={0}
                opacity={0.92}
                blur={14}
                displace={0}
                distortionScale={0}
                redOffset={0}
                greenOffset={0}
                blueOffset={0}
                mixBlendMode="normal"
                style={{
                    position: 'fixed',
                    top: '16px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 100
                }}
            >
                <div className="container">
                    <nav className="nav" aria-label="Main Navigation">
                        <Link to="/" className="logo-link" aria-label="Thinktivity Media Home" onClick={handleNavClick}>
                            <span className="logo-wordmark">
                                THINKTIVITY <span className="logo-wordmark-sub">MEDIA</span>
                            </span>
                        </Link>

                        <div className="nav-center">
                            <ul className="nav-links">
                                {navItems.map((item) => (
                                    <li key={item.path}>
                                        <NavLink
                                            to={item.path}
                                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                                            end={item.path === '/'}
                                        >
                                            {item.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="nav-right">
                            <Link to="/contact" className="nav-cta-btn" onClick={handleNavClick}>
                                Contact Us <i className="ri-arrow-right-up-line"></i>
                            </Link>
                        </div>

                        <button
                            className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`}
                            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isMenuOpen}
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            <span></span>
                            <span></span>
                        </button>
                    </nav>
                </div>
            </GlassSurface>

            {/* Mobile Menu Overlay */}
            <div
                className={`mobile-menu-overlay ${isMenuOpen ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
                aria-hidden="true"
            />

            {/* Mobile Menu Panel */}
            <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`} aria-hidden={!isMenuOpen}>
                <nav className="mobile-nav" aria-label="Mobile Navigation">
                    <ul className="mobile-nav-links">
                        {navItems.map((item, index) => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                                    end={item.path === '/'}
                                    onClick={handleNavClick}
                                >
                                    <span className="mobile-nav-number">0{index + 1}</span>
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                        <li>
                            <NavLink
                                to="/contact"
                                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                                onClick={handleNavClick}
                            >
                                <span className="mobile-nav-number">07</span>
                                Contact Us
                            </NavLink>
                        </li>
                    </ul>

                    <div className="mobile-menu-footer">
                        <Link to="/contact" className="btn btn-primary" onClick={handleNavClick}>
                            Contact Us <i className="ri-arrow-right-line"></i>
                        </Link>
                    </div>
                </nav>
            </div>
        </>
    )
}

export default Header
