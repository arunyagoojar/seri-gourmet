import React from 'react';

export const Reviews: React.FC = () => {
  const reviews = [
    {
      author: 'Ananya S.',
      rating: 5,
      role: 'Jaipur Local Foodie',
      comment:
        'Hands down the finest 100% eggless macarons in Jaipur! The salted caramel and lemon macarons taste just like the ones from Parisian pâtisseries. Extraordinary texture.',
    },
    {
      author: 'Rahul Mathur',
      rating: 5,
      role: 'Custom Cake Client',
      comment:
        'Ordered a vintage 2-tier chocolate truffle cake for our anniversary. Not only was it visually stunning, but the Belgian ganache was rich and fudgy without being overly sweet.',
    },
    {
      author: 'Pooja Khandelwal',
      rating: 5,
      role: 'Regular Patron',
      comment:
        'Their Mocha Tres Leches tub and Nutella Bombolonis are out of this world! Knowing everything is 100% pure vegetarian makes it our go-to bakery for every family celebration.',
    },
  ];

  return (
    <section style={{ padding: '6rem 0', backgroundColor: 'var(--cream-100)' }}>
      <div className="container">
        <div className="section-header">
          <span className="subheading">COMMUNITY LOVE</span>
          <h2>Loved by Jaipur’s Dessert Connoisseurs</h2>
          <div className="gold-divider">
            <span style={{ color: 'var(--gold-500)', fontSize: '0.9rem' }}>✦</span>
          </div>
          <p>
            Rated ⭐ <strong>4.1 / 5</strong> on Zomato by hundreds of happy dessert lovers across Jaipur.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
          }}
        >
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="card-hover"
              style={{
                backgroundColor: '#FFFDF9',
                borderRadius: 'var(--radius-lg)',
                padding: '2.5rem',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid rgba(234, 219, 194, 0.75)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', gap: '3px', color: 'var(--gold-500)', fontSize: '1.1rem', marginBottom: '1rem' }}>
                  {'★'.repeat(rev.rating)}
                </div>

                <p
                  style={{
                    color: 'var(--charcoal-800)',
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '1.05rem',
                    lineHeight: 1.6,
                    marginBottom: '1.75rem',
                  }}
                >
                  "{rev.comment}"
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(79, 9, 27, 0.08)', paddingTop: '1rem' }}>
                <div style={{ fontWeight: 700, color: 'var(--wine-900)', fontSize: '0.95rem' }}>{rev.author}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--charcoal-400)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {rev.role}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Callout */}
        <div
          style={{
            marginTop: '4rem',
            textAlign: 'center',
            backgroundColor: '#FFFDF9',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem',
            border: '1px solid rgba(234, 219, 194, 0.75)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>📸</div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--wine-900)', marginBottom: '0.5rem' }}>
            Follow Our Daily Bakes on Instagram
          </h3>
          <p style={{ color: 'var(--charcoal-600)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
            Tag <strong>@seri_thegourmetkitchen</strong> to get featured on our page!
          </p>
          <a
            href="https://www.instagram.com/seri_thegourmetkitchen/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ padding: '0.75rem 2rem' }}
          >
            <span>Follow @seri_thegourmetkitchen</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
