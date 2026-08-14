import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onOrderClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(250, 244, 233, 0.94)' : 'rgba(250, 244, 233, 0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: scrolled ? '1px solid rgba(79, 9, 27, 0.1)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 20px rgba(79, 9, 27, 0.05)' : 'none',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '0.85rem',
          paddingBottom: '0.85rem',
        }}
      >
        {/* Left: 100% Eggless Pill (Desktop) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="badge-pill badge-veg" style={{ display: 'none', }} id="desktop-badge">
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--veg-green)' }}></span>
            100% EGGLESS PÂTISSERIE
          </div>
          <style>{`
            @media (min-width: 900px) {
              #desktop-badge { display: inline-flex !important; }
            }
          `}</style>
        </div>

        {/* Center: Brand Typography Wordmark */}
        <a
          href="#"
          style={{
            textDecoration: 'none',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.35rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              color: 'var(--wine-900)',
              lineHeight: 0.95,
            }}
          >
            <span style={{ fontStyle: 'normal' }}>S</span>
            <span style={{ fontStyle: 'italic' }}>erí</span>
          </span>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.55rem',
              fontWeight: 700,
              letterSpacing: '0.3em',
              color: 'var(--gold-600)',
              marginTop: '0.2rem',
              textTransform: 'uppercase',
            }}
          >
            THE GOURMET KITCHEN
          </span>
        </a>

        {/* Right: Desktop Navigation & Direct Action */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <nav
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '1.75rem',
            }}
            id="desktop-nav"
          >
            <a href="#menu" style={navLinkStyle}>Menu</a>
            <a href="#story" style={navLinkStyle}>Our Story</a>
            <a href="#signatures" style={navLinkStyle}>Signatures</a>
            <a href="#custom-cakes" style={navLinkStyle}>Custom Cakes</a>
            <a href="#hampers" style={navLinkStyle}>Hampers</a>
            <a href="#visit" style={navLinkStyle}>Visit</a>
          </nav>
          <style>{`
            @media (min-width: 1024px) {
              #desktop-nav { display: flex !important; }
            }
          `}</style>

          <a
            href="https://www.zomato.com/jaipur/seri-the-gourmet-kitchen-1-sodala/order"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ padding: '0.6rem 1.25rem', fontSize: '0.8rem' }}
          >
            <span>Order Online</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '5px',
              width: '36px',
              height: '36px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
            }}
            id="mobile-toggle"
            aria-label="Toggle Navigation Menu"
          >
            <span style={{ width: '100%', height: '2px', backgroundColor: 'var(--wine-900)', borderRadius: '2px', transition: '0.3s' }}></span>
            <span style={{ width: '80%', height: '2px', backgroundColor: 'var(--wine-900)', borderRadius: '2px', transition: '0.3s' }}></span>
            <span style={{ width: '100%', height: '2px', backgroundColor: 'var(--wine-900)', borderRadius: '2px', transition: '0.3s' }}></span>
          </button>
          <style>{`
            @media (min-width: 1024px) {
              #mobile-toggle { display: none !important; }
            }
          `}</style>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            background: 'var(--cream-50)',
            borderBottom: '1px solid rgba(79, 9, 27, 0.1)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
          }}
        >
          <a href="#menu" onClick={() => setMobileMenuOpen(false)} style={mobileLinkStyle}>Menu (14 Categories)</a>
          <a href="#story" onClick={() => setMobileMenuOpen(false)} style={mobileLinkStyle}>Our Story & Philosophy</a>
          <a href="#signatures" onClick={() => setMobileMenuOpen(false)} style={mobileLinkStyle}>Signature Collections</a>
          <a href="#custom-cakes" onClick={() => setMobileMenuOpen(false)} style={mobileLinkStyle}>Custom Cake Studio</a>
          <a href="#hampers" onClick={() => setMobileMenuOpen(false)} style={mobileLinkStyle}>Luxury Gift Hampers</a>
          <a href="#visit" onClick={() => setMobileMenuOpen(false)} style={mobileLinkStyle}>Visit & Timings</a>
          <div style={{ paddingTop: '0.5rem', display: 'flex', gap: '0.75rem' }}>
            <a
              href="https://wa.me/918107142296"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ flex: 1, padding: '0.75rem' }}
            >
              WhatsApp Us
            </a>
            <a
              href="https://www.zomato.com/jaipur/seri-the-gourmet-kitchen-1-sodala/order"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ flex: 1, padding: '0.75rem' }}
            >
              Order Zomato
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

const navLinkStyle: React.CSSProperties = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.86rem',
  fontWeight: 600,
  letterSpacing: '0.04em',
  color: 'var(--charcoal-800)',
  textDecoration: 'none',
  transition: 'color 0.2s ease',
};

const mobileLinkStyle: React.CSSProperties = {
  fontFamily: 'var(--font-serif)',
  fontSize: '1.25rem',
  fontWeight: 500,
  color: 'var(--wine-900)',
  textDecoration: 'none',
  padding: '0.35rem 0',
};
