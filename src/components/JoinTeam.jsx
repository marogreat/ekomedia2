import { useState } from 'react'

export default function JoinTeam() {
  const [showToast, setShowToast] = useState(false)

  const submitJoin = (e) => {
    e.preventDefault()
    setShowToast(true)
    e.target.reset()
    setTimeout(() => setShowToast(false), 5000)
  }

  return (
    <section className="join" id="join">
      <div className="section-tag reveal">Careers</div>
      <h2 className="section-title reveal">Join the Ekomedia Family</h2>
      <div className="title-line reveal"></div>
      <p className="section-sub reveal">
        We&apos;re always looking for creative minds, bold storytellers, and passionate marketers.
        If that&apos;s you — let&apos;s talk.
      </p>
      <div className="join-wrap">
        <div className="join-form-card reveal">
          <form id="joinForm" onSubmit={submitJoin}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Your name" required />
              </div>
              <div className="form-group">
                <label>Role You&apos;re Applying For</label>
                <input type="text" placeholder="e.g. Content Creator, Photographer" required />
              </div>
            </div>
            <div className="form-group">
              <label>Portfolio / Instagram Link</label>
              <input type="url" placeholder="https://instagram.com/yourhandle" />
            </div>
            <div className="form-group">
              <label>Tell us about yourself</label>
              <textarea placeholder="Who are you and what do you bring to the table?"></textarea>
            </div>
            <button type="submit" className="btn-submit">Apply Now →</button>
            <div className={`success-toast${showToast ? ' show' : ''}`} id="joinToast">
              ✓ Application received! We&apos;ll reach out if there&apos;s a fit.
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

