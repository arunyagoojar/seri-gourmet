import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--wine-950)',
        color: 'var(--cream-200)',
        paddingTop: '5rem',
        paddingBottom: '2.5rem',
        borderTop: '1px solid rgba(201, 157, 66, 0.2)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '3.5rem',
            marginBottom: '4rem',
          }}
        >
          {/* Col 1: Brand & Wordmark */}
          <div style={{ maxWidth: '340px' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2.8rem',
                  fontWeight: 600,
                  color: 'var(--cream-100)',
                  lineHeight: 0.95,
                }}
              >
                <span style={{ fontStyle: 'normal' }}>S</span>
                <span style={{ fontStyle: 'italic' }}>erí</span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.65rem',
                  fontWeight: 700,
                  letterSpacing: '0.3em',
                  color: 'var(--gold-400)',
                  marginTop: '0.35rem',
                }}
              >
                THE GOURMET KITCHEN
              </div>
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--cream-300)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
              Jaipur's luxury 100% eggless French pâtisserie & artisanal bakery. Crafted fresh daily with single-origin Belgian chocolate, French butter, and culinary mastery.
            </p>

            <div className="badge-pill badge-veg" style={{ backgroundColor: 'rgba(46, 125, 50, 0.25)', color: '#A5D6A7', borderColor: '#2E7D32' }}>
              🌱 100% EGGLESS ASSURANCE
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--gold-300)', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Explore Our Kitchen
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <li><a href="#menu" style={footerLinkStyle}>All 14 Menu Categories</a></li>
              <li><a href="#signatures" style={footerLinkStyle}>Signature Macarons & Tubs</a></li>
              <li><a href="#custom-cakes" style={footerLinkStyle}>Custom Celebration Cakes</a></li>
              <li><a href="#hampers" style={footerLinkStyle}>Luxury Gift Hampers</a></li>
              <li><a href="#story" style={footerLinkStyle}>Our Eggless Philosophy</a></li>
              <li><a href="#visit" style={footerLinkStyle}>Visit Swej Farm Studio</a></li>
            </ul>
          </div>

          {/* Col 3: Studio Location & Hours */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--gold-300)', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Studio & Timings
            </h4>
            <address style={{ fontStyle: 'normal', fontSize: '0.88rem', color: 'var(--cream-300)', lineHeight: 1.6, marginBottom: '1rem' }}>
              Plot H33, Kesar Kunj, Swej Farm Road, Saini Colony, Ram Nagar, Sodala, Jaipur, Rajasthan 302019
            </address>

            <div style={{ fontSize: '0.85rem', color: 'var(--cream-300)', lineHeight: 1.5, marginBottom: '1rem' }}>
              <div><strong>Mon – Fri:</strong> 10:00 AM – 9:00 PM</div>
              <div><strong>Sat – Sun:</strong> 10:00 AM – 10:00 PM</div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a href="tel:+918107142296" style={{ ...footerLinkStyle, fontWeight: 700, color: 'var(--gold-300)' }}>
                📞 +91 81071 42296
              </a>
            </div>
          </div>

          {/* Col 4: Online Delivery */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--gold-300)', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              Order Online
            </h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--cream-300)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              Fresh doorstep delivery available across Jaipur via Zomato & direct WhatsApp pre-orders.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a
                href="https://www.zomato.com/jaipur/seri-the-gourmet-kitchen-1-sodala/order"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
                style={{ padding: '0.75rem 1.25rem', fontSize: '0.82rem' }}
              >
                <span>Order on Zomato</span>
                <span>⭐ 4.1</span>
              </a>

              <a
                href="https://www.instagram.com/seri_thegourmetkitchen/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-cream"
                style={{ padding: '0.75rem 1.25rem', fontSize: '0.82rem' }}
              >
                <span>Instagram @seri_thegourmetkitchen</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.8rem',
            color: 'var(--charcoal-400)',
          }}
        >
          <div>
            © {new Date().getFullYear()} Serí — The Gourmet Kitchen. All rights reserved.
          </div>
          <div>
            100% Pure Vegetarian & Eggless Pâtisserie • Jaipur, Rajasthan
          </div>
        </div>
      </div>
    </footer>
  );
};

const footerLinkStyle: React.CSSProperties = {
  color: 'var(--cream-300)',
  textDecoration: 'none',
  transition: 'color 0.2s ease',
};
