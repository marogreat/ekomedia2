import { useState } from 'react'

export default function Contact() {
  const [showToast, setShowToast] = useState(false)

  const submitForm = (e) => {
    e.preventDefault()
    setShowToast(true)
    e.target.reset()
    setTimeout(() => setShowToast(false), 5000)
  }

  return (
    <section className="contact" id="contact">
      <div className="section-tag reveal">Get In Touch</div>
      <h2 className="section-title reveal">Let&apos;s Work Together</h2>
      <div className="title-line reveal"></div>
      <div className="contact-wrap">
        <div className="contact-info reveal">
          <h3>Tell us about your brand</h3>
          <p>
            We work with businesses that are ready to make an impact.
            Fill in the form and we&apos;ll get back to you within 24 hours.
          </p>
          <div className="contact-detail">
            <div className="contact-detail-icon">
              <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </div>
            <div className="contact-detail-text">
              <a href="mailto:Info@ekomedia.online">Info@ekomedia.online</a>
            </div>
          </div>
          <div className="contact-detail">
            <div className="contact-detail-icon">
              <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.37 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
            <div className="contact-detail-text">
              <a href="tel:+96170914981">+961 70 914 981</a>
            </div>
          </div>
          <div className="contact-detail">
            <div className="contact-detail-icon">
              <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </div>
            <div className="contact-detail-text">
              <a href="https://www.instagram.com/ekomedia.online" target="_blank" rel="noreferrer">@ekomedia.online</a>
            </div>
          </div>
          <div className="contact-detail">
            <div className="contact-detail-icon">
              <svg viewBox="0 0 24 24"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </div>
            <div className="contact-detail-text">
              <a href="https://www.tiktok.com/@ekomedia.online" target="_blank" rel="noreferrer">@ekomedia.online</a>
            </div>
          </div>
          <div className="social-row" style={{marginTop:24}}>
            <a href="https://www.instagram.com/ekomedia.online" target="_blank" rel="noreferrer" className="social-btn">
              <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="https://www.tiktok.com/@ekomedia.online" target="_blank" rel="noreferrer" className="social-btn">
              <svg viewBox="0 0 24 24"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </a>
            <a href="mailto:Info@ekomedia.online" className="social-btn">
              <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </a>
          </div>
        </div>
        <div className="form-card reveal reveal-delay-2">
          <form id="contactForm" onSubmit={submitForm}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Your full name" required />
              </div>
              <div className="form-group">
                <label>Business Name</label>
                <input type="text" placeholder="Your business" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Contact Number</label>
                <input type="tel" placeholder="+234 000 000 0000" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="you@yourbrand.com" required />
              </div>
            </div>
            <div className="form-group">
              <label>Budget</label>
              <select>
                <option value="" disabled selected>Select your budget range</option>
                <option>Under ₦100,000</option>
                <option>₦100,000 – ₦500,000</option>
                <option>₦500,000 – ₦1,000,000</option>
                <option>Above ₦1,000,000</option>
              </select>
            </div>
            <div className="form-group">
              <label>Project Period</label>
              <input type="text" placeholder="e.g. 1 month, 3 months, ongoing" />
            </div>
            <button type="submit" className="btn-submit">Send Enquiry →</button>
            <div className={`success-toast${showToast ? ' show' : ''}`} id="successToast">
              ✓ Thanks! We&apos;ll be in touch within 24 hours.
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

