import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section
      style={{
        position: 'relative',
        paddingTop: '3.5rem',
        paddingBottom: '5rem',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, var(--cream-100) 0%, var(--cream-200) 100%)',
      }}
    >
      {/* Subtle Background Decorative Circles */}
      <div
        style={{
          position: 'absolute',
          top: '-150px',
          right: '-150px',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201, 157, 66, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-100px',
          left: '-100px',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79, 9, 27, 0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3.5rem',
            alignItems: 'center',
          }}
          id="hero-grid"
        >
          {/* Left: Text & Content */}
          <div style={{ maxWidth: '640px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
              <span className="badge-pill badge-gold">
                ✦ JAIPUR'S GOURMET PÂTISSERIE
              </span>
              <span className="badge-pill badge-veg">
                🌱 100% EGGLESS
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5.2vw, 4.4rem)',
                lineHeight: 1.08,
                color: 'var(--wine-900)',
                letterSpacing: '-0.02em',
                marginBottom: '1.5rem',
              }}
            >
              Artisanal French bakes, crafted with passion & <span style={{ fontStyle: 'italic', color: 'var(--wine-700)' }}>100% eggless</span> mastery.
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
                color: 'var(--charcoal-600)',
                lineHeight: 1.65,
                marginBottom: '2.25rem',
                maxWidth: '540px',
              }}
            >
              From delicate French macarons and flaky croissants to melt-in-mouth tres leches tubs and bespoke celebration cakes — baked fresh daily in Sodala, Jaipur.
            </p>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginBottom: '2.5rem' }}>
              <a href="#menu" className="btn btn-primary" style={{ padding: '0.95rem 2.2rem', fontSize: '0.95rem' }}>
                <span>Explore Full Menu</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </a>

              <a
                href="https://wa.me/918107142296?text=Hi%20Seri%20Gourmet%20Kitchen,%20I%20would%20like%20to%20place%20an%20order%20/%20inquire%20about%20your%20cakes."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ padding: '0.95rem 2rem', fontSize: '0.95rem' }}
              >
                <span>WhatsApp Order</span>
                <span style={{ color: 'var(--gold-500)' }}>✦</span>
              </a>
            </div>

            {/* Social Proof & Quick Highlights */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem',
                borderTop: '1px solid rgba(79, 9, 27, 0.12)',
                paddingTop: '1.75rem',
                maxWidth: '520px',
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--wine-900)' }}>
                  14+
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--charcoal-600)' }}>
                  Pâtisserie Categories
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--wine-900)' }}>
                  100%
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--charcoal-600)' }}>
                  Pure Vegetarian
                </div>
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--wine-900)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  4.1 <span style={{ fontSize: '1.1rem', color: 'var(--gold-500)' }}>★</span>
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--charcoal-600)' }}>
                  Zomato Verified
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Visual Composition (Chicago Pastry Style) */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'relative',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-xl)',
                border: '6px solid #FFFDF9',
                aspectRatio: '4/4.8',
                maxHeight: '560px',
              }}
            >
              <img
                src="/images/brand_cover.jpeg"
                alt="Seri The Gourmet Kitchen French Pâtisserie Display"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 60%, rgba(37, 3, 11, 0.7) 100%)',
                }}
              />

              {/* Bottom Tag on Image */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '1.5rem',
                  left: '1.5rem',
                  right: '1.5rem',
                  color: 'white',
                }}
              >
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold-300)', marginBottom: '0.2rem' }}>
                  Artisanal Kitchen & Pâtisserie
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontWeight: 600 }}>
                  Swej Farm Road, Sodala, Jaipur
                </div>
              </div>
            </div>

            {/* Floating Badge 1: Fresh Daily */}
            <div
              className="card-hover"
              style={{
                position: 'absolute',
                top: '-20px',
                left: '-20px',
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(12px)',
                padding: '0.85rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid rgba(244, 235, 217, 0.8)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'var(--wine-800)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold-400)',
                  fontSize: '1.1rem',
                }}
              >
                🥐
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--wine-900)' }}>
                  Fresh Batch Daily
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--charcoal-600)' }}>
                  French Butter & Callebaut
                </div>
              </div>
            </div>

            {/* Floating Badge 2: Signature Macarons */}
            <div
              className="card-hover"
              style={{
                position: 'absolute',
                bottom: '-25px',
                right: '-15px',
                background: 'var(--wine-800)',
                color: 'white',
                padding: '0.9rem 1.35rem',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid rgba(201, 157, 66, 0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div style={{ fontSize: '1.4rem' }}>✨</div>
              <div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', fontWeight: 600, color: 'var(--gold-300)' }}>
                  100% Eggless
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', color: 'var(--cream-200)', letterSpacing: '0.04em' }}>
                  Handcrafted Macarons & Tubs
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          #hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
};
