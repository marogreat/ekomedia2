import { useState, useEffect } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setMenuOpen((prev) => !prev)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
        <div className="nav-logo">
          <div className="logo-mark">
            <img src="Assets/eko media logo.png" alt="Ekomedia Logo" height="56" style={{width:'auto'}} />
          </div>
        </div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#pricing">Pricing</a>
          <a href="#join">Join the Team</a>
          <a href="#contact">Contact Us</a>
        </div>
        <a href="Assets/Ekomedia brochure.pdf" className="brochure-btn" download>Brochure</a>
        <a href="#contact" className="nav-cta">Get Started</a>
        <div className="hamburger" id="hamburger" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} id="mobileMenu">
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#pricing" onClick={closeMenu}>Pricing</a>
        <a href="#join" onClick={closeMenu}>Join the Team</a>
        <a href="#contact" onClick={closeMenu}>Contact Us</a>
        <a href="#contact" className="nav-cta" onClick={closeMenu}>Get Started</a>
      </div>
    </>
  )
}
