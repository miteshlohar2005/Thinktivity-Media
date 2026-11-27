import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import {
  Compass,
  UserCheck,
  Rocket,
  BarChart3,
  ArrowRight,
  Sparkles,
  Users,
  Target,
  PackageCheck,
  CheckCircle2,
  X,
  ArrowUpRight
} from 'lucide-react'
import './Pages.css'

export default function Campaigns() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedCampaign, setSelectedCampaign] = useState(null)

  const lastTriggerRef = useRef(null)
  const modalRef = useRef(null)
  const closeBtnRef = useRef(null)

  const handleOpenModal = (campaign, e) => {
    lastTriggerRef.current = e.currentTarget
    setSelectedCampaign(campaign)
  }

  const handleCloseModal = () => {
    setSelectedCampaign(null)
  }

  // Modal Focus Management, Keyboard Trapping and Scroll Restoration
  useEffect(() => {
    if (selectedCampaign) {
      document.body.style.overflow = 'hidden'

      // Focus close button on open
      const timer = setTimeout(() => {
        closeBtnRef.current?.focus()
      }, 50)

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          handleCloseModal()
          return
        }

        // Trap focus inside modal on Tab
        if (e.key === 'Tab' && modalRef.current) {
          const focusableElements = modalRef.current.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
          const firstElement = focusableElements[0]
          const lastElement = focusableElements[focusableElements.length - 1]

          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault()
              lastElement?.focus()
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault()
              firstElement?.focus()
            }
          }
        }
      }

      window.addEventListener('keydown', handleKeyDown)

      return () => {
        clearTimeout(timer)
        window.removeEventListener('keydown', handleKeyDown)
        document.body.style.overflow = 'unset'
        // Restore focus to triggering button
        lastTriggerRef.current?.focus()
      }
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [selectedCampaign])

  const categories = [
    'All',
    'Product Promotions',
    'Brand Collaborations',
    'Social Media',
    'UGC'
  ]

  const campaignConcepts = [
    {
      id: 'beauty-skincare',
      title: 'Glow & Hydrate Clean Skincare Launch',
      vertical: 'Beauty & Skincare',
      category: 'Product Promotions',
      badge: 'CAMPAIGN CONCEPT',
      image: '/images/concept-product.jpg',
      alt: 'Clean skincare and beauty cosmetics flat lay demonstration',
      shortDesc: 'A multi-creator unboxing and tutorial series showcasing a hydration-first skincare line to beauty enthusiasts.',
      creatorProfile: 'Micro and mid-tier skincare specialists, aesthetic beauty vloggers, and dermatologist-recommended creators.',
      objective: 'Drive authentic product education, build consumer confidence through genuine ingredient reviews, and demonstrate AM/PM application routines.',
      deliverables: '12 dedicated TikTok reviews, 8 aesthetic Instagram Reels, and 20 high-resolution UGC product photography assets for social ad usage.',
      proposedApproach: 'Sample seeding accompanied by creative briefs emphasizing unfiltered first impressions, skin texture close-ups, and natural morning light demonstrations.',
      tags: ['Skincare', 'Product Review', 'Unboxing', 'Reels']
    },
    {
      id: 'fashion-lifestyle',
      title: 'Urban Minimalist Streetwear Collab',
      vertical: 'Fashion & Lifestyle',
      category: 'Brand Collaborations',
      badge: 'CAMPAIGN CONCEPT',
      image: '/images/concept-lifestyle.jpg',
      alt: 'Sneaker and contemporary streetwear design showcase',
      shortDesc: 'Seasonal styling activations partnering with urban fashion tastemakers to showcase capsule wardrobe versatility.',
      creatorProfile: 'Urban fashion stylists, modern lifestyle vloggers, and contemporary streetwear content creators.',
      objective: 'Establish genuine lifestyle credibility within streetwear culture, drive organic brand mentions, and generate relatable outfit inspiration.',
      deliverables: '6 lookbook carousel posts, 10 dynamic styling transition Reels, and coordinated Instagram Story drops with swipeable links.',
      proposedApproach: 'Curated styling capsules where each creator pairs signature apparel pieces into their authentic everyday city routines and casual weekender vlogs.',
      tags: ['Streetwear', 'Lookbook', 'Brand Collab', 'Styling']
    },
    {
      id: 'food-beverage',
      title: 'Artisanal Cafe & Specialty Brew Activation',
      vertical: 'Food & Beverage',
      category: 'Social Media',
      badge: 'CAMPAIGN CONCEPT',
      image: '/images/test-food-campaign.jpg',
      alt: 'Atmospheric artisanal coffeehouse with patrons enjoying specialty drinks',
      shortDesc: 'Hyper-local cafe discovery and artisanal beverage campaign driving foot traffic and social culinary buzz.',
      creatorProfile: 'Local foodies, cafe culture vloggers, culinary storytellers, and lifestyle photographers.',
      objective: 'Build footfall and localized social awareness for a specialty cafe brand through mouth-watering visual storytelling and authentic taste reactions.',
      deliverables: '10 cafe experience vlog Reels, 15 behind-the-scenes barista stories, and geo-tagged food guides on Instagram and TikTok.',
      proposedApproach: 'Exclusive tasting invitations paired with ambient lifestyle capture, spotlighting specialty drinks, pastry pairings, and welcoming workspace aesthetics.',
      tags: ['Cafe Culture', 'Food & Drink', 'Local Buzz', 'Experience']
    },
    {
      id: 'tech-review',
      title: 'Next-Gen Workspace & Audio Review',
      vertical: 'Technology Product Review',
      category: 'Product Promotions',
      badge: 'CAMPAIGN CONCEPT',
      image: '/images/test-tech-campaign.jpg',
      alt: 'Ergonomic workspace desk setup with premium headphones, keyboard and mouse',
      shortDesc: 'In-depth desk setup reviews and productivity integration highlighting ergonomic workspace gear.',
      creatorProfile: 'Tech reviewers, productivity vloggers, remote-work influencers, and minimalist workspace designers.',
      objective: 'Position premium audio and workspace accessories as essential daily productivity tools for creators and modern professionals.',
      deliverables: '4 dedicated long-form YouTube evaluations, 8 fast-paced feature breakdown Reels, and 15 desk setup aesthetic photo posts.',
      proposedApproach: 'Hands-on hardware testing emphasizing build quality, acoustic sound stages, Bluetooth multi-pairing, and practical productivity improvements.',
      tags: ['Tech Review', 'Desk Setup', 'Productivity', 'Audio']
    },
    {
      id: 'fitness-wellness',
      title: 'Daily Movement & Active Living Challenge',
      vertical: 'Fitness & Wellness',
      category: 'Brand Collaborations',
      badge: 'CAMPAIGN CONCEPT',
      image: '/images/cat-wellness.jpg',
      alt: 'Group active fitness class with women training in a bright modern studio',
      shortDesc: 'Community-driven movement activation encouraging balanced wellness, active apparel comfort, and daily routines.',
      creatorProfile: 'Certified yoga instructors, mindful movement advocates, and everyday active lifestyle influencers.',
      objective: 'Inspire healthy habits while authentically highlighting apparel stretch, breathability, and functional comfort during real workouts.',
      deliverables: '12 follow-along workout Reels, a 7-day community story challenge, and creator Q&As addressing sustainable fitness habits.',
      proposedApproach: 'Creator-led mini-challenges with easy-to-follow movement routines, encouraging followers to participate and share their personal progress.',
      tags: ['Wellness', 'Activewear', 'Community', 'Fitness']
    },
    {
      id: 'ugc-engine',
      title: 'Authentic Everyday UGC Content Engine',
      vertical: 'UGC Campaign',
      category: 'UGC',
      badge: 'DEMONSTRATION',
      image: '/images/ugc-product-review.jpg',
      alt: 'Creator demonstrating beauty and hair care product for user-generated content',
      shortDesc: 'High-volume user-generated content production delivering organic, hook-driven vertical videos for paid and organic feeds.',
      creatorProfile: 'Everyday consumers, micro-creators, and on-camera UGC specialists with relatable storytelling styles.',
      objective: 'Generate a rich, multi-angle library of authentic video ads designed to drive high watch times, click-through rates, and social trust.',
      deliverables: '24 vertical UGC video variations (testing diverse hooks, problem-solution angles, and clear calls-to-action) with full commercial usage rights.',
      proposedApproach: 'Structured creator briefs focusing on genuine problem-solution framing, real-world product usage demonstrations, and natural unscripted delivery.',
      tags: ['UGC', 'Paid Social', 'Short Form', 'Video Ads']
    }
  ]

  const filteredCampaigns = activeCategory === 'All'
    ? campaignConcepts
    : campaignConcepts.filter((c) => c.category === activeCategory)

  const approachSteps = [
    {
      number: '01',
      title: 'Strategy & Planning',
      icon: Compass,
      desc: 'We define the campaign angle, audience targets, and messaging pillars tailored to your brand’s commercial milestones.'
    },
    {
      number: '02',
      title: 'Creator Selection',
      icon: UserCheck,
      desc: 'We evaluate and vet creators whose aesthetic, tone, and audience demographics authentically match your product values.'
    },
    {
      number: '03',
      title: 'Content & Execution',
      icon: Rocket,
      desc: 'We coordinate clear briefs, sample logistics, review rounds, and scheduled publishing across high-impact platforms.'
    },
    {
      number: '04',
      title: 'Performance Review',
      icon: BarChart3,
      desc: 'We analyze reach, community engagement, and creative resonance to extract meaningful takeaways for ongoing growth.'
    }
  ]

  return (
    <div className="page-container campaigns-page">
      <SEO
        title="Our Work & Campaign Concepts | Thinktivity Media"
        description="Explore our campaign concepts and creative frameworks demonstrating how Thinktivity Media plans and executes influencer marketing activations."
        canonicalPath="/campaigns"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Our Work', path: '/campaigns' }
        ]}
      />
      <div className="container">
        {/* SECTION 1: HERO (2-Column Editorial Layout) */}
        <header className="page-hero-grid campaigns-hero-grid">
          <div className="page-hero-text">
            <div className="page-eyebrow">
              <span className="eyebrow-line"></span>
              <span className="mono">OUR WORK & CAMPAIGNS</span>
            </div>

            <h1 className="page-title">
              Creative Influence. <br />
              <span className="text-accent">Meaningful Impact.</span>
            </h1>

            <p className="page-subtitle">
              Explore our campaign concepts and creative frameworks illustrating how Thinktivity Media strategizes, coordinates, and executes creator partnerships across high-growth verticals.
            </p>

            <div className="page-hero-actions">
              <Link to="/contact" className="btn btn-primary">
                <span>Plan a Campaign</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="btn btn-outline">
                <span>View Our Services</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="page-hero-image-wrap">
            <div className="page-photo-frame">
              <img
                src="/images/creator-community.jpg"
                alt="Content creators collaborating on creative social media campaign production"
                className="page-hero-photo"
                loading="eager"
              />
              <div className="page-photo-badge mono">
                <span>CREATIVE CAMPAIGN CONCEPTS</span>
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 2 & 3: CATEGORY FILTER & CAMPAIGN CONCEPTS SHOWCASE */}
        <section className="page-section campaigns-showcase-section" aria-label="Campaign Concepts Showcase">
          <div className="section-head-centered">
            <div className="head-pill mono">CONCEPT SHOWCASE</div>
            <h2 className="section-title">Featured Campaign Concepts</h2>
            <p className="section-subtitle">
              Visual demonstrations illustrating our approach to creator storytelling, structured promotions, and vertical social content.
            </p>
          </div>

          {/* Category Filter Controls */}
          <div className="campaign-filter-strip" role="toolbar" aria-label="Filter campaign categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
              >
                <span>{cat === 'All' ? 'All Campaigns' : cat}</span>
                {cat === 'All' && (
                  <span className="filter-count mono">({campaignConcepts.length})</span>
                )}
              </button>
            ))}
          </div>

          {/* Campaign Cards Grid */}
          <div className="campaigns-concept-grid">
            {filteredCampaigns.map((campaign) => (
              <article key={campaign.id} className="campaign-card">
                <div className="campaign-card-thumb-wrap">
                  <img
                    src={campaign.image}
                    alt={campaign.alt}
                    className="campaign-card-img"
                    loading="lazy"
                  />
                  <div className="campaign-thumb-overlay"></div>
                  <span className="campaign-badge-pill mono">{campaign.badge}</span>
                  <span className="campaign-category-tag mono">{campaign.vertical}</span>
                </div>

                <div className="campaign-card-body">
                  <div className="campaign-meta-row">
                    <span className="campaign-category-label mono">{campaign.category}</span>
                  </div>

                  <h3 className="campaign-card-title">{campaign.title}</h3>
                  <p className="campaign-card-desc">{campaign.shortDesc}</p>

                  <div className="campaign-tags-row">
                    {campaign.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="campaign-tag-chip mono">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="campaign-card-footer">
                    <button
                      type="button"
                      className="btn btn-card-detail"
                      onClick={(e) => handleOpenModal(campaign, e)}
                      aria-haspopup="dialog"
                    >
                      <span>View Campaign Details</span>
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 4: 4-STEP CAMPAIGN APPROACH WORKFLOW */}
        <section className="page-section campaign-approach-section" aria-label="Our Campaign Approach">
          <div className="campaign-workflow-container">
            <div className="section-head-centered">
              <div className="head-pill mono">METHODOLOGY</div>
              <h2 className="section-title">Our Campaign Approach</h2>
              <p className="section-subtitle">
                A structured four-phase workflow designed to provide clarity, creative alignment, and disciplined execution.
              </p>
            </div>

            <div className="campaign-approach-grid">
              {approachSteps.map((step) => {
                const StepIcon = step.icon
                return (
                  <div key={step.number} className="campaign-step-card">
                    <div className="step-card-header">
                      <span className="step-num mono">{step.number}</span>
                      <div className="step-icon-wrap">
                        <StepIcon size={20} color="#153F30" />
                      </div>
                    </div>
                    <h3 className="step-card-title">{step.title}</h3>
                    <p className="step-card-desc">{step.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: FINAL CTA STRIP (Dark Green Surface) */}
        <section className="page-section campaigns-cta-section" aria-label="Campaign Action">
          <div className="campaigns-cta-strip">
            <div className="cta-strip-inner">
              <div className="cta-badge mono">
                <span className="badge-glow-dot"></span>
                <span>PARTNER WITH US</span>
              </div>
              <h2 className="cta-strip-title">Let's Create Your Next Impactful Campaign.</h2>
              <p className="cta-strip-desc">
                Whether launching a new product, expanding community awareness, or generating high-converting UGC, Thinktivity Media brings strategic creator partnerships to life.
              </p>
              <div className="cta-actions">
                <Link to="/contact" className="btn btn-cta-primary">
                  <span>Plan a Campaign</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="mailto:thinktivitymedia01@gmail.com"
                  className="btn btn-cta-outline"
                  aria-label="Email Thinktivity Media"
                >
                  <span>Email Our Team</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* DETAIL MODAL (Accessible Dialog with Focus Trap & Restoration) */}
      {selectedCampaign && (
        <div
          className="campaign-modal-backdrop"
          onClick={handleCloseModal}
          role="presentation"
        >
          <div
            ref={modalRef}
            className="campaign-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="modal-header">
              <div className="modal-badge-group">
                <span className="modal-pill-badge mono">{selectedCampaign.badge}</span>
                <span className="modal-category-chip mono">{selectedCampaign.vertical}</span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close-btn"
                onClick={handleCloseModal}
                aria-label="Close campaign details"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="modal-body">
              <h2 id="modal-title" className="modal-title">
                {selectedCampaign.title}
              </h2>

              <div className="modal-image-wrap">
                <img
                  src={selectedCampaign.image}
                  alt={selectedCampaign.alt}
                  className="modal-banner-img"
                />
              </div>

              <div className="modal-overview-box">
                <h3 className="modal-subheading">Campaign Overview</h3>
                <p className="modal-overview-text">{selectedCampaign.shortDesc}</p>
              </div>

              <div className="modal-details-grid">
                <div className="modal-detail-item">
                  <div className="detail-item-icon">
                    <Users size={18} color="#153F30" />
                  </div>
                  <div className="detail-item-content">
                    <h4 className="detail-label mono">TARGET CREATOR PROFILE</h4>
                    <p className="detail-text">{selectedCampaign.creatorProfile}</p>
                  </div>
                </div>

                <div className="modal-detail-item">
                  <div className="detail-item-icon">
                    <Target size={18} color="#153F30" />
                  </div>
                  <div className="detail-item-content">
                    <h4 className="detail-label mono">CAMPAIGN OBJECTIVE</h4>
                    <p className="detail-text">{selectedCampaign.objective}</p>
                  </div>
                </div>

                <div className="modal-detail-item">
                  <div className="detail-item-icon">
                    <PackageCheck size={18} color="#153F30" />
                  </div>
                  <div className="detail-item-content">
                    <h4 className="detail-label mono">CONTENT DELIVERABLES</h4>
                    <p className="detail-text">{selectedCampaign.deliverables}</p>
                  </div>
                </div>

                <div className="modal-detail-item">
                  <div className="detail-item-icon">
                    <Sparkles size={18} color="#153F30" />
                  </div>
                  <div className="detail-item-content">
                    <h4 className="detail-label mono">PROPOSED APPROACH</h4>
                    <p className="detail-text">{selectedCampaign.proposedApproach}</p>
                  </div>
                </div>
              </div>

              {/* Informative Disclaimer */}
              <div className="modal-disclaimer-note">
                <CheckCircle2 size={16} color="#B63757" className="disclaimer-icon" />
                <span className="mono">
                  Concept Demonstration: This framework illustrates Thinktivity Media’s strategic methodology, planning structure, and deliverable standards.
                </span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="modal-footer">
              <Link
                to="/contact"
                className="btn btn-primary modal-action-btn"
                onClick={handleCloseModal}
              >
                <span>Discuss Similar Campaign</span>
                <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                className="btn btn-outline modal-cancel-btn"
                onClick={handleCloseModal}
              >
                <span>Close</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
