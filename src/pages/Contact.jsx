import { useState } from 'react'
import './Pages.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('thinktivitymedia01@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="page-container">
      <div className="container">
        <header className="page-header">
          <div className="page-eyebrow">
            <span className="eyebrow-line"></span>
            <span className="mono">Get In Touch</span>
          </div>
          <h1 className="page-title">
            Let's Start a <span className="text-accent">Conversation</span>
          </h1>
          <p className="page-subtitle">
            Whether you are a brand looking to scale creator partnerships or an influencer ready to collaborate, we would love to hear from you.
          </p>
        </header>

        <section className="contact-cards-grid">
          <div className="contact-info-card">
            <div className="contact-icon">
              <i className="ri-mail-line"></i>
            </div>
            <h2 className="contact-card-title">Email Us Directly</h2>
            <p className="contact-card-desc">
              Drop us an email with your campaign goals or creator portfolio. We respond promptly.
            </p>
            <div className="contact-action-group">
              <a
                href="mailto:thinktivitymedia01@gmail.com"
                className="btn btn-primary"
                aria-label="Send email to thinktivitymedia01@gmail.com"
              >
                <i className="ri-mail-send-line"></i> Open Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-outline"
                aria-label="Copy email address"
              >
                <i className={copied ? "ri-check-line" : "ri-file-copy-line"}></i>
                {copied ? "Copied!" : "Copy Email"}
              </button>
            </div>
            <span className="contact-email-label mono">thinktivitymedia01@gmail.com</span>
          </div>

          <div className="contact-info-card">
            <div className="contact-icon">
              <i className="ri-instagram-line"></i>
            </div>
            <h2 className="contact-card-title">Follow On Instagram</h2>
            <p className="contact-card-desc">
              Stay connected with our agency updates, creator highlights, and marketing insights.
            </p>
            <div className="contact-action-group">
              <a
                href="https://www.instagram.com/thinktivity.media/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                aria-label="Visit Thinktivity Media Instagram"
              >
                <i className="ri-instagram-line"></i> @thinktivity.media
              </a>
            </div>
            <span className="contact-email-label mono">https://www.instagram.com/thinktivity.media/</span>
          </div>
        </section>

        <section className="contact-note-strip">
          <div className="contact-note-inner">
            <span className="mono text-accent">THINKTIVITY MEDIA</span>
            <p>Strategy • Creativity • Impact — Elevating brands through creator-led influence.</p>
          </div>
        </section>
      </div>
    </div>
  )
}
