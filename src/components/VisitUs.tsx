import React from 'react';

export const VisitUs: React.FC = () => {
  return (
    <section id="visit" style={{ padding: '6rem 0', backgroundColor: 'var(--cream-50)' }}>
      <div className="container">
        <div className="section-header">
          <span className="subheading">VISIT OUR STUDIO</span>
          <h2>Experience The Kitchen in Jaipur</h2>
          <div className="gold-divider">
            <span style={{ color: 'var(--gold-500)', fontSize: '0.9rem' }}>✦</span>
          </div>
          <p>
            Drop by our bakery in Swej Farm, Sodala for fresh daily takeaways, pre-order consultations, or enjoy swift doorstep delivery across Jaipur.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2.5rem',
            maxWidth: '1080px',
            margin: '0 auto',
          }}
          id="visit-grid"
        >
          {/* Card 1: Address & Details */}
          <div
            className="card-hover"
            style={{
              backgroundColor: '#FFFDF9',
              borderRadius: 'var(--radius-lg)',
              padding: '2.5rem',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid rgba(234, 219, 194, 0.8)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <span className="badge-pill badge-gold">📍 SODALA / SWEJ FARM</span>
                <span className="badge-pill badge-veg">OPEN DAILY</span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--wine-900)', marginBottom: '1rem' }}>
                Serí — The Gourmet Kitchen
              </h3>

              <div style={{ color: 'var(--charcoal-800)', fontSize: '0.96rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                Plot H33, Kesar Kunj, Swej Farm Road, Saini Colony, Ram Nagar, Sodala, Jaipur, Rajasthan 302019
              </div>

              <div style={{ borderTop: '1px solid rgba(79, 9, 27, 0.08)', borderBottom: '1px solid rgba(79, 9, 27, 0.08)', padding: '1.25rem 0', margin: '1.5rem 0' }}>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--gold-600)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                  Opening Hours
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', marginBottom: '0.35rem', color: 'var(--charcoal-800)' }}>
                  <span>Monday – Friday</span>
                  <strong>10:00 AM – 9:00 PM</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', color: 'var(--charcoal-800)' }}>
                  <span>Saturday – Sunday</span>
                  <strong>10:00 AM – 10:00 PM</strong>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <a
                href="tel:+918107142296"
                className="btn btn-secondary"
                style={{ flex: '1 1 180px', padding: '0.85rem' }}
              >
                <span>Call Kitchen</span>
                <span>📞</span>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=26.8916365,75.7775085"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ flex: '1 1 180px', padding: '0.85rem' }}
              >
                <span>Get Directions</span>
                <span>🗺️</span>
              </a>
            </div>
          </div>

          {/* Card 2: Delivery & Ordering Partners */}
          <div
            className="card-hover"
            style={{
              backgroundColor: 'var(--wine-800)',
              color: 'white',
              borderRadius: 'var(--radius-lg)',
              padding: '2.5rem',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid rgba(201, 157, 66, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <span className="badge-pill badge-gold" style={{ marginBottom: '1rem' }}>
                DOORSTEP DELIVERY
              </span>

              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', color: 'var(--cream-100)', marginBottom: '1rem' }}>
                Order from the Comfort of Your Home
              </h3>

              <p style={{ color: 'var(--cream-200)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                Craving our signature French macarons, hot brioche bombolonis, or a fresh tub of tres leches? Order instantly via Zomato or direct WhatsApp delivery.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a
                href="https://www.zomato.com/jaipur/seri-the-gourmet-kitchen-1-sodala/order"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
                style={{ padding: '0.95rem', width: '100%', fontSize: '0.95rem' }}
              >
                <span>Order on Zomato (⭐ 4.1 Rating)</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>

              <a
                href="https://wa.me/918107142296"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-cream"
                style={{ padding: '0.85rem', width: '100%' }}
              >
                <span>Direct WhatsApp Helpline (+91 81071 42296)</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 860px) {
          #visit-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
      `}</style>
    </section>
  );
};
