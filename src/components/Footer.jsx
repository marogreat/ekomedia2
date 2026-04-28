export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <img src="Assets/eko media logo.png" alt="Ekomedia Logo" height="60" style={{width:'auto'}} />
          <p>A full-service media and marketing agency built to move brands forward.</p>
          <div className="footer-tagline">Creative ideas· real results</div>
        </div>
        <div className="footer-col">
          <h4>Navigate</h4>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#join">Join the Team</a>
          <a href="#contact">Contact Us</a>
        </div>
        <div className="footer-col">
          <h4>Connect</h4>
          <a href="mailto:Info@ekomedia.online">Info@ekomedia.online</a>
          <a href="tel:+96170914981">+961 70 914 981</a>
          <a href="https://www.instagram.com/ekomedia.online" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.tiktok.com/@ekomedia.online" target="_blank" rel="noreferrer">TikTok</a>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Ekomedia. All rights reserved. · Lagos, Nigeria</div>
    </footer>
  )
}

