import { useState } from 'react'
import SEO from '../components/SEO'
import {
  Mail,
  Copy,
  Check,
  ExternalLink,
  ChevronDown,
  Building2,
  Sparkles,
  ArrowRight,
  Send,
  HelpCircle,
  FileText
} from 'lucide-react'
import './Pages.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const officialEmail = 'thinktivitymedia01@gmail.com'
  const officialInstagramUrl = 'https://www.instagram.com/thinktivity.media/'
  const officialInstagramHandle = '@thinktivity.media'

  const brandSubject = 'Brand Collaboration Inquiry - Thinktivity Media'
  const brandBody = `Hello Thinktivity Media,

Brand Name: 
Industry: 
Campaign Objective: 
Preferred Campaign Timeline: 

I would like to discuss potential influencer marketing opportunities.

Thank you.`

  const creatorSubject = 'Creator Collaboration Inquiry - Thinktivity Media'
  const creatorBody = `Hello Thinktivity Media,

Creator Name: 
Content Niche: 
Instagram / Social Profile: 
Collaboration Interests: 

I would like to explore potential brand collaboration opportunities.

Thank you.`

  const brandMailto = `mailto:${officialEmail}?subject=${encodeURIComponent(brandSubject)}&body=${encodeURIComponent(brandBody)}`
  const creatorMailto = `mailto:${officialEmail}?subject=${encodeURIComponent(creatorSubject)}&body=${encodeURIComponent(creatorBody)}`
  const directMailto = `mailto:${officialEmail}`

  const handleCopyEmail = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(officialEmail)
        setCopied(true)
        setCopyError(false)
        setTimeout(() => setCopied(false), 2500)
      } else {
        // Fallback for environments where navigator.clipboard is unavailable
        const textArea = document.createElement('textarea')
        textArea.value = officialEmail
        textArea.style.position = 'fixed'
        textArea.style.left = '-999999px'
        textArea.style.top = '-999999px'
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        const successful = document.execCommand('copy')
        document.body.removeChild(textArea)
        if (successful) {
          setCopied(true)
          setCopyError(false)
          setTimeout(() => setCopied(false), 2500)
        } else {
          setCopyError(true)
        }
      }
    } catch {
      setCopyError(true)
      setTimeout(() => setCopyError(false), 3000)
    }
  }

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const faqs = [
    {
      question: 'How can brands collaborate with Thinktivity Media?',
      answer: 'Brands can connect directly through our official email (thinktivitymedia01@gmail.com) to discuss marketing goals, product highlights, and target audiences. We structure tailored campaign strategies, creator matchmaking, and end-to-end execution across product promotions, reviews, and social activations.'
    },
    {
      question: 'How can influencers connect with Thinktivity Media?',
      answer: 'Influencers and digital creators can introduce themselves by emailing our team or reaching out on Instagram (@thinktivity.media). Sharing your social profiles, content niche, and collaboration interests allows our agency to evaluate potential alignments for upcoming brand campaigns.'
    },
    {
      question: 'What influencer marketing services does Thinktivity Media offer?',
      answer: 'Thinktivity Media offers seven official agency capabilities: Influencer Discovery, Brand Collaborations, Product Promotions, Campaign Strategy, Social Media Promotions, Review and Unboxing Videos, and User-Generated Content (UGC).'
    },
    {
      question: 'Can creators from different content categories reach out?',
      answer: 'Yes. We welcome creators across diverse verticals including lifestyle, fashion, beauty, food and travel, technology, fitness and wellness, as well as creators specializing in dedicated vertical UGC video production.'
    },
    {
      question: 'How can I discuss a potential campaign?',
      answer: 'You can select the "Discuss Your Campaign" pathway above to launch a pre-formatted email inquiry, email us directly at thinktivitymedia01@gmail.com, or send a direct message on our official Instagram page.'
    },
    {
      question: 'Where can I contact Thinktivity Media?',
      answer: 'You can contact Thinktivity Media through our verified official email address at thinktivitymedia01@gmail.com or via our official Instagram handle @thinktivity.media (https://www.instagram.com/thinktivity.media/).'
    }
  ]

  return (
    <div className="page-container contact-page">
      <SEO
        title="Contact Us | Thinktivity Media"
        description="Contact Thinktivity Media to discuss your next influencer marketing campaign or creator partnership. Reach us via email or Instagram."
        canonicalPath="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' }
        ]}
      />
      <div className="container">
        {/* SECTION 1: CONTACT HERO */}
        <header className="page-header contact-hero-header">
          <div className="page-eyebrow">
            <span className="eyebrow-line"></span>
            <span className="mono">LET'S CONNECT</span>
          </div>
          <h1 className="page-title">
            Great Collaborations Start <br />
            <span className="text-accent">With a Conversation.</span>
          </h1>
          <p className="page-subtitle">
            Whether you're a brand looking for the right creators or an influencer seeking meaningful collaborations, we'd love to hear from you.
          </p>
        </header>

        {/* SECTION 2: TWO CONTACT PATHWAYS */}
        <section className="page-section contact-pathways-section" aria-label="Contact Pathways">
          <div className="contact-pathways-grid">
            {/* Card 1: I'm a Brand */}
            <div className="pathway-card brand-pathway-card">
              <div className="pathway-card-inner">
                <div className="pathway-badge mono">
                  <Building2 size={14} />
                  <span>FOR BRANDS</span>
                </div>
                <h2 className="pathway-title">Let's Build Your Next Campaign.</h2>
                <p className="pathway-desc">
                  Connect with Thinktivity Media to discuss your brand, marketing objectives and potential influencer collaborations.
                </p>
                <div className="pathway-action-wrap">
                  <a
                    href={brandMailto}
                    className="btn btn-primary pathway-btn"
                    aria-label="Discuss Your Campaign via prefilled email"
                  >
                    <span>Discuss Your Campaign</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="pathway-footer-hint mono">
                  <span>Opens email with prefilled campaign brief template</span>
                </div>
              </div>
            </div>

            {/* Card 2: I'm a Creator */}
            <div className="pathway-card creator-pathway-card">
              <div className="pathway-card-inner">
                <div className="pathway-badge mono accent">
                  <Sparkles size={14} />
                  <span>FOR CREATORS</span>
                </div>
                <h2 className="pathway-title">Let's Create Something Together.</h2>
                <p className="pathway-desc">
                  Introduce your content, creativity and audience to explore potential brand collaboration opportunities.
                </p>
                <div className="pathway-action-wrap">
                  <a
                    href={creatorMailto}
                    className="btn btn-primary pathway-btn"
                    aria-label="Explore Collaborations via prefilled email"
                  >
                    <span>Explore Collaborations</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="pathway-footer-hint mono">
                  <span>Opens email with prefilled creator profile template</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: OFFICIAL CONTACT CHANNELS */}
        <section className="page-section official-channels-section" aria-label="Official Contact Channels">
          <div className="section-head-centered">
            <div className="head-pill mono">DIRECT CHANNELS</div>
            <h2 className="section-title">Official Contact Methods</h2>
            <p className="section-subtitle">
              Reach out directly through our verified agency communication channels.
            </p>
          </div>

          <div className="channels-grid">
            {/* Email Card */}
            <div className="channel-card email-channel-card">
              <div className="channel-icon-wrap">
                <Mail size={24} color="#153F30" />
              </div>
              <div className="channel-meta">
                <span className="channel-type mono">OFFICIAL EMAIL</span>
                <h3 className="channel-value">{officialEmail}</h3>
                <p className="channel-desc">
                  Direct communication for brand briefs, campaign inquiries, creator submissions, and partnerships.
                </p>
              </div>
              <div className="channel-actions">
                <a
                  href={directMailto}
                  className="btn btn-primary channel-btn"
                  aria-label="Send Email to Thinktivity Media"
                >
                  <Send size={16} />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-outline channel-copy-btn"
                  aria-label="Copy email address to clipboard"
                >
                  {copied ? <Check size={16} color="#B63757" /> : <Copy size={16} />}
                  <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
                </button>
              </div>
              {copyError && (
                <div className="copy-alert copy-alert-error" role="status">
                  <span className="mono">Please manually copy: {officialEmail}</span>
                </div>
              )}
              {copied && (
                <div className="copy-alert copy-alert-success" role="status">
                  <span className="mono">✓ {officialEmail} copied to clipboard!</span>
                </div>
              )}
            </div>

            {/* Instagram Card */}
            <div className="channel-card instagram-channel-card">
              <div className="channel-icon-wrap">
                <i className="ri-instagram-line instagram-icon"></i>
              </div>
              <div className="channel-meta">
                <span className="channel-type mono">OFFICIAL INSTAGRAM</span>
                <h3 className="channel-value">{officialInstagramHandle}</h3>
                <p className="channel-desc">
                  Follow our agency updates, creator highlights, and marketing perspectives on Instagram.
                </p>
              </div>
              <div className="channel-actions">
                <a
                  href={officialInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary channel-btn"
                  aria-label="Visit Thinktivity Media on Instagram (opens in new tab)"
                >
                  <span>Visit Instagram</span>
                  <ExternalLink size={16} />
                </a>
              </div>
              <div className="channel-link-url mono">
                <span>{officialInstagramUrl}</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: WHAT TO SHARE WITH US */}
        <section className="page-section what-to-share-section" aria-label="What to Share With Us">
          <div className="what-to-share-container">
            <div className="section-head-centered">
              <div className="head-pill mono">PREPARATION</div>
              <h2 className="section-title">What to Share With Us</h2>
              <p className="section-subtitle">
                To help our team understand your requirements and respond effectively, please consider including the following details in your message.
              </p>
            </div>

            <div className="what-to-share-grid">
              {/* For Brands */}
              <div className="share-col-card">
                <div className="share-col-header">
                  <div className="share-icon-circle">
                    <Building2 size={20} color="#153F30" />
                  </div>
                  <div className="share-col-title-wrap">
                    <span className="share-col-pill mono">GUIDE</span>
                    <h3 className="share-col-title">For Brands</h3>
                  </div>
                </div>
                <ul className="share-points-list">
                  <li>
                    <span className="point-bullet mono">01</span>
                    <div className="point-content">
                      <strong>Brand name & industry</strong>
                      <p>Your company profile, sector, and core products or service offerings.</p>
                    </div>
                  </li>
                  <li>
                    <span className="point-bullet mono">02</span>
                    <div className="point-content">
                      <strong>Marketing objectives</strong>
                      <p>Key goals: brand awareness, product launches, engagement, or creative assets.</p>
                    </div>
                  </li>
                  <li>
                    <span className="point-bullet mono">03</span>
                    <div className="point-content">
                      <strong>Target audience</strong>
                      <p>Demographic profile, geographic focus, and consumer interests you wish to reach.</p>
                    </div>
                  </li>
                  <li>
                    <span className="point-bullet mono">04</span>
                    <div className="point-content">
                      <strong>Preferred campaign formats</strong>
                      <p>Product reviews, social reels, unboxings, collaborations, or vertical UGC video assets.</p>
                    </div>
                  </li>
                  <li>
                    <span className="point-bullet mono">05</span>
                    <div className="point-content">
                      <strong>Expected campaign timeline</strong>
                      <p>Proposed launch window, milestone dates, and overall campaign duration.</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* For Creators */}
              <div className="share-col-card">
                <div className="share-col-header">
                  <div className="share-icon-circle accent">
                    <Sparkles size={20} color="#B63757" />
                  </div>
                  <div className="share-col-title-wrap">
                    <span className="share-col-pill mono accent">GUIDE</span>
                    <h3 className="share-col-title">For Creators</h3>
                  </div>
                </div>
                <ul className="share-points-list">
                  <li>
                    <span className="point-bullet mono accent">01</span>
                    <div className="point-content">
                      <strong>Name & social media profiles</strong>
                      <p>Your full name or creator alias and links to your active social media channels.</p>
                    </div>
                  </li>
                  <li>
                    <span className="point-bullet mono accent">02</span>
                    <div className="point-content">
                      <strong>Content niche</strong>
                      <p>Primary focus: beauty, fashion, lifestyle, tech, food, fitness, or vertical UGC.</p>
                    </div>
                  </li>
                  <li>
                    <span className="point-bullet mono accent">03</span>
                    <div className="point-content">
                      <strong>Audience information</strong>
                      <p>General community demographics, audience engagement, and geographical presence.</p>
                    </div>
                  </li>
                  <li>
                    <span className="point-bullet mono accent">04</span>
                    <div className="point-content">
                      <strong>Content formats</strong>
                      <p>The formats you excel at: Instagram Reels, TikToks, unboxings, YouTube, or aesthetic stills.</p>
                    </div>
                  </li>
                  <li>
                    <span className="point-bullet mono accent">05</span>
                    <div className="point-content">
                      <strong>Collaboration interests</strong>
                      <p>The types of brand partnerships and product activations that resonate with your personal style.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="share-note-banner">
              <FileText size={16} color="#153F30" />
              <span className="mono">
                Informational guidance only. All inquiries are received directly via email or Instagram.
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 5: FREQUENTLY ASKED QUESTIONS */}
        <section className="page-section contact-faq-section" aria-label="Frequently Asked Questions">
          <div className="section-head-centered">
            <div className="head-pill mono">FAQ</div>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Common questions about working with Thinktivity Media for brands and content creators.
            </p>
          </div>

          <div className="faq-accordion-container" role="region" aria-label="FAQ Accordion">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={index}
                  className={`faq-item ${isOpen ? 'open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                  >
                    <span className="faq-question-text">{faq.question}</span>
                    <span className="faq-icon-indicator" aria-hidden="true">
                      <ChevronDown
                        size={18}
                        className={`faq-chevron ${isOpen ? 'rotated' : ''}`}
                      />
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    className={`faq-answer-panel ${isOpen ? 'open' : ''}`}
                    hidden={!isOpen}
                  >
                    <p className="faq-answer-text">{faq.answer}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* SECTION 6: FINAL CTA */}
        <section className="page-section contact-final-cta-section" aria-label="Final Call to Action">
          <div className="contact-final-cta-card">
            <div className="cta-badge mono">
              <span className="badge-glow-dot"></span>
              <span>GET IN TOUCH</span>
            </div>
            <h2 className="cta-strip-title">Strategy. Creativity. Impact.</h2>
            <p className="cta-strip-desc">
              Let's explore meaningful opportunities for your brand or creator journey.
            </p>
            <div className="cta-actions">
              <a
                href={directMailto}
                className="btn btn-cta-primary"
                aria-label="Email Thinktivity Media"
              >
                <Mail size={16} />
                <span>Email Us</span>
              </a>
              <a
                href={officialInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cta-outline"
                aria-label="Connect with Thinktivity Media on Instagram"
              >
                <i className="ri-instagram-line"></i>
                <span>Connect on Instagram</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
