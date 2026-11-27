import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Copy, Check, ExternalLink, ArrowRight } from 'lucide-react'
import './Footer.css'

function Footer() {
    const [copied, setCopied] = useState(false)
    const [copyError, setCopyError] = useState(false)

    const officialEmail = 'thinktivitymedia01@gmail.com'
    const officialInstagramUrl = 'https://www.instagram.com/thinktivity.media/'

    const handleCopyEmail = async () => {
        try {
            if (navigator?.clipboard?.writeText) {
                await navigator.clipboard.writeText(officialEmail)
                setCopied(true)
                setCopyError(false)
                setTimeout(() => setCopied(false), 2000)
            } else {
                const textArea = document.createElement('textarea')
                textArea.value = officialEmail
                textArea.style.position = 'fixed'
                textArea.style.left = '-999999px'
                document.body.appendChild(textArea)
                textArea.focus()
                textArea.select()
                const successful = document.execCommand('copy')
                document.body.removeChild(textArea)
                if (successful) {
                    setCopied(true)
                    setCopyError(false)
                    setTimeout(() => setCopied(false), 2000)
                } else {
                    setCopyError(true)
                }
            }
        } catch {
            setCopyError(true)
            setTimeout(() => setCopyError(false), 2500)
        }
    }

    const quickLinks = [
        { label: 'Home', path: '/' },
        { label: 'About Us', path: '/about' },
        { label: 'Services', path: '/services' },
        { label: 'Our Work / Campaigns', path: '/campaigns' },
        { label: 'Contact Us', path: '/contact' }
    ]

    const collaborateLinks = [
        { label: 'For Brands', path: '/for-brands' },
        { label: 'For Influencers', path: '/for-influencers' }
    ]

    return (
        <footer className="footer" role="contentinfo">
            <div className="container footer-container">
                {/* 4-Column Desktop Layout */}
                <div className="footer-top-grid">
                    {/* COLUMN 1 — BRAND */}
                    <div className="footer-col footer-col-brand">
                        <Link to="/" className="footer-logo-link" aria-label="Thinktivity Media Home">
                            <span className="footer-brand-title">
                                THINKTIVITY <span className="footer-brand-sub">MEDIA</span>
                            </span>
                        </Link>
                        <div className="footer-tagline-wrap">
                            <span className="footer-tagline mono">Strategy • Creativity • Impact</span>
                        </div>
                        <p className="footer-desc">
                            Connecting brands and creators through strategic influencer marketing and authentic storytelling.
                        </p>
                        <div className="footer-agency-pill mono">
                            <span className="pill-dot"></span>
                            <span>INFLUENCER MARKETING AGENCY</span>
                        </div>
                    </div>

                    {/* COLUMN 2 — QUICK LINKS */}
                    <div className="footer-col footer-col-nav">
                        <span className="footer-col-heading mono">Quick Links</span>
                        <ul className="footer-links-list">
                            {quickLinks.map(link => (
                                <li key={link.path}>
                                    <Link to={link.path} className="footer-link">
                                        <ArrowRight size={13} className="footer-link-icon" />
                                        <span>{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* COLUMN 3 — COLLABORATE */}
                    <div className="footer-col footer-col-collaborate">
                        <span className="footer-col-heading mono">Collaborate</span>
                        <ul className="footer-links-list">
                            {collaborateLinks.map(link => (
                                <li key={link.path}>
                                    <Link to={link.path} className="footer-link">
                                        <ArrowRight size={13} className="footer-link-icon" />
                                        <span>{link.label}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* COLUMN 4 — GET IN TOUCH */}
                    <div className="footer-col footer-col-contact">
                        <span className="footer-col-heading mono">Get In Touch</span>
                        <div className="footer-contact-items">
                            {/* Official Email Link & Copy Action */}
                            <div className="footer-touch-item">
                                <span className="touch-label mono">EMAIL</span>
                                <a
                                    href={`mailto:${officialEmail}`}
                                    className="footer-touch-value footer-link"
                                    aria-label={`Send email to ${officialEmail}`}
                                >
                                    <Mail size={14} className="touch-icon" />
                                    <span>{officialEmail}</span>
                                </a>
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    className="footer-copy-btn"
                                    aria-label="Copy email address"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={13} color="#E86D85" />
                                            <span className="mono">Copied!</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={13} />
                                            <span className="mono">Copy Email</span>
                                        </>
                                    )}
                                </button>
                                {copyError && (
                                    <span className="footer-copy-error mono">Please copy manually</span>
                                )}
                            </div>

                            {/* Instagram Profile */}
                            <div className="footer-touch-item">
                                <span className="touch-label mono">INSTAGRAM</span>
                                <a
                                    href={officialInstagramUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-touch-value footer-link"
                                    aria-label="Visit Thinktivity Media Instagram (opens in new tab)"
                                >
                                    <i className="ri-instagram-line touch-icon-insta"></i>
                                    <span>@thinktivity.media</span>
                                    <ExternalLink size={12} className="external-icon" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="footer-divider"></div>

                {/* BOTTOM BAR */}
                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} Thinktivity Media. All rights reserved.
                    </p>
                    <div className="footer-meta-badges">
                        <span className="footer-badge">
                            <span className="badge-dot-pink"></span>
                            <span className="mono">Strategy • Creativity • Impact</span>
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
