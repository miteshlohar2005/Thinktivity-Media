import { Link } from 'react-router-dom'
import { ArrowUpRight, Sparkles, Megaphone, Video } from 'lucide-react'
import './Hero.css'

function Hero() {
    return (
        <section className="hero-editorial" aria-label="Hero Section">
            <div className="container hero-editorial-container">
                {/* Left Column: Editorial Headline & Actions */}
                <div className="hero-col-left">
                    <div className="hero-eyebrow-pill">
                        <span className="eyebrow-dot"></span>
                        <span className="mono">INFLUENCER MARKETING AGENCY</span>
                    </div>

                    <h1 className="hero-editorial-title">
                        Turning Influence <br />
                        Into <span className="text-highlight">Impact.</span>
                    </h1>

                    <div className="hero-tagline-strip">
                        <span className="tagline-item">Strategy</span>
                        <span className="tagline-dot">•</span>
                        <span className="tagline-item">Creativity</span>
                        <span className="tagline-dot">•</span>
                        <span className="tagline-item">Impact</span>
                    </div>

                    <p className="hero-editorial-desc">
                        We connect brands with the right creators to build meaningful collaborations,
                        engaging content and impactful marketing campaigns.
                    </p>

                    <div className="hero-editorial-cta-group">
                        <Link to="/for-brands" className="hero-cta-btn primary-brand-btn">
                            <span>I'm a Brand</span>
                            <ArrowUpRight size={18} className="cta-arrow-icon" />
                        </Link>
                        <Link to="/for-influencers" className="hero-cta-btn secondary-creator-btn">
                            <span>I'm a Creator</span>
                            <ArrowUpRight size={18} className="cta-arrow-icon" />
                        </Link>
                    </div>

                    <div className="hero-trust-metrics">
                        <div className="metric-item">
                            <span className="metric-val mono">7</span>
                            <span className="metric-lbl">Core Services</span>
                        </div>
                        <div className="metric-sep"></div>
                        <div className="metric-item">
                            <span className="metric-val mono">STRATEGY</span>
                            <span className="metric-lbl">Tailored Campaign Strategy</span>
                        </div>
                        <div className="metric-sep"></div>
                        <div className="metric-item">
                            <span className="metric-val mono">EXECUTION</span>
                            <span className="metric-lbl">End-to-End Campaign Support</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Editorial Visual Composition with Creator Recording Review */}
                <div className="hero-col-right">
                    <div className="composition-wrap">
                        {/* Main Editorial Photo Frame */}
                        <div className="hero-photo-frame">
                            <img
                                src="/images/hero-creator-review.jpg"
                                alt="Beauty and lifestyle creator demonstrating and recording a product review with camera setup"
                                className="hero-main-img"
                                loading="eager"
                                fetchPriority="high"
                                width="440"
                                height="480"
                            />
                            <div className="hero-img-gradient-overlay"></div>
                            
                            <div className="hero-photo-caption">
                                <div className="caption-badge mono">
                                    <Sparkles size={12} color="#E86D85" />
                                    <span>CREATOR MARKETING</span>
                                </div>
                                <span className="caption-title">Authentic Storytelling</span>
                                <span className="caption-sub mono">Editorial creator partnerships</span>
                            </div>
                        </div>

                        {/* Floating Card 1: Top Right - Product Promotions (Positioned cleanly outside image text) */}
                        <div className="comp-card floating-card top-float">
                            <div className="card-icon-round">
                                <Megaphone size={16} color="#153F30" />
                            </div>
                            <div className="float-card-text">
                                <span className="float-heading">Product Promotions</span>
                                <span className="float-sub mono">UGC & Product Reviews</span>
                            </div>
                        </div>

                        {/* Floating Card 2: Positioned cleanly beneath the frame header, never overlapping the bottom caption */}
                        <div className="comp-card floating-card bottom-float">
                            <div className="card-icon-round">
                                <Video size={16} color="#153F30" />
                            </div>
                            <div className="float-card-text">
                                <div className="creator-status-ring">
                                    <span className="status-live-dot"></span>
                                    <span className="mono">CREATOR COLLABORATIONS</span>
                                </div>
                                <span className="float-sub mono">Strategic Brand Partnerships</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
