import React from 'react';

export const BrandStory: React.FC = () => {
  const pillars = [
    {
      icon: '🌱',
      title: '100% Eggless Excellence',
      description:
        'We have perfected authentic French & European pâtisserie methods to craft light-as-air textures, silky ganaches, and flaky crumb entirely without eggs.',
    },
    {
      icon: '🍫',
      title: 'Callebaut & Pure French Butter',
      description:
        'We never cut corners on ingredients. From single-origin Belgian chocolate to real dairy butter and Madagascar bourbon vanilla, purity defines every bake.',
    },
    {
      icon: '🥖',
      title: 'Fresh Small-Batch Baking',
      description:
        'Our ovens in Sodala start before dawn every day. Breads, laminated croissants, delicate tarts, and bombolonis are produced in limited batches for peak freshness.',
    },
    {
      icon: '🎂',
      title: 'Bespoke Celebration Studio',
      description:
        'From vintage tiered wedding cakes to bespoke fondant bakes and curated festive gifting hampers, we turn life’s milestones into edible art.',
    },
  ];

  return (
    <section id="story" style={{ padding: '6rem 0', backgroundColor: 'var(--cream-50)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="subheading">OUR STORY & PHILOSOPHY</span>
          <h2>Where French Tradition Meets Jaipur’s Warmth</h2>
          <div className="gold-divider">
            <span style={{ color: 'var(--gold-500)', fontSize: '0.9rem' }}>✦</span>
          </div>
          <p>
            Serí was born out of a desire to bring true gourmet European baking to Jaipur without compromising on vegetarian values. Every recipe is a delicate balance of science, artistry, and culinary love.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem',
            marginTop: '3.5rem',
          }}
        >
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="card-hover"
              style={{
                backgroundColor: 'var(--cream-100)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.5rem 2rem',
                border: '1px solid rgba(79, 9, 27, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '16px',
                  backgroundColor: 'var(--wine-800)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  marginBottom: '1.5rem',
                  boxShadow: '0 6px 16px rgba(79, 9, 27, 0.2)',
                }}
              >
                {pillar.icon}
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.35rem',
                  color: 'var(--wine-900)',
                  marginBottom: '0.85rem',
                  lineHeight: 1.25,
                }}
              >
                {pillar.title}
              </h3>

              <p
                style={{
                  color: 'var(--charcoal-600)',
                  fontSize: '0.92rem',
                  lineHeight: 1.6,
                }}
              >
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
