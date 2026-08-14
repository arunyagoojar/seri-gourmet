import React from 'react';
import type { MenuItem } from '../types';

interface HampersSectionProps {
  onSelectItem: (item: MenuItem) => void;
}

export const HampersSection: React.FC<HampersSectionProps> = ({ onSelectItem }) => {
  const hampers = [
    {
      title: 'The Macaroon Box',
      pieces: '12 Assorted Pieces',
      description: 'A celebration in a box. Golden caramel, rich Belgian chocolate, tangy lemon, and Lotus Biscoff macarons with luxury satin ribbon wrapping.',
      image: '/images/menu/ctl_750527209_3849d8b1648fab62055ffb5819388220.png',
      tag: 'BESTSELLER GIFT',
      item: {
        id: 'ctl_750527209',
        name: 'The Macaroon Box [1 Box, 12 Pieces]',
        description: 'A box of colour, crunch and celebration. Each macaron at Serí is made with finesse from golden caramel and rich chocolate to bright lemon and crunchy biscoff.',
        tag: 'Gifting Box',
        is_veg: true,
        images: ['/images/menu/ctl_750527209_3849d8b1648fab62055ffb5819388220.png'],
        local_images: ['/images/menu/ctl_750527209_3849d8b1648fab62055ffb5819388220.png'],
      } as MenuItem,
    },
    {
      title: 'The Mingle Gourmet Box',
      pieces: 'Curated 6-Item Feast',
      description: 'Cheese Straws + French Palmiers + Cranberry Cookies + Almond Choco-Chip Cookies + Granola + Ragi Savoury Crisps.',
      image: '/images/menu/ctl_750527210_47ffdf23919a09d0a4a4d3c904143318.jpg',
      tag: 'SIGNATURE HAMPER',
      item: {
        id: 'ctl_750527210',
        name: 'The Mingle Box [250 g each]',
        description: 'Cheese Straws+Palmiers+Cranberry Cookies+Almond Choco-Chip Cookies+Granola+Ragi Chips packed in a luxury keepsake gift box.',
        tag: 'Hamper',
        is_veg: true,
        images: ['/images/menu/ctl_750527210_47ffdf23919a09d0a4a4d3c904143318.jpg'],
        local_images: ['/images/menu/ctl_750527210_47ffdf23919a09d0a4a4d3c904143318.jpg'],
      } as MenuItem,
    },
    {
      title: 'Fudgy Brownie Box',
      pieces: '6 Fudgy Squares',
      description: 'Ultra-decadent Callebaut chocolate brownies with crackly tops and glossy swirls, individually nested in festive gift packaging.',
      image: '/images/menu/ctl_767495573_f3510a7322ba6875ed5deb69efee5781.jpg',
      tag: 'FESTIVE FAVORITE',
      item: {
        id: 'ctl_767495573',
        name: 'Brownie Box [1 Box, 6 Pieces]',
        description: 'Fudgy brownies perfectly moist with a crackly top and deep chocolate flavour packed in a festive hamper.',
        tag: 'Brownie Hamper',
        is_veg: true,
        images: ['/images/menu/ctl_767495573_f3510a7322ba6875ed5deb69efee5781.jpg'],
        local_images: ['/images/menu/ctl_767495573_f3510a7322ba6875ed5deb69efee5781.jpg'],
      } as MenuItem,
    },
  ];

  return (
    <section id="hampers" style={{ padding: '6rem 0', backgroundColor: 'var(--cream-100)' }}>
      <div className="container">
        <div className="section-header">
          <span className="subheading">CURATED LUXURY GIFTING</span>
          <h2>Thoughtful Hampers & Festive Treats</h2>
          <div className="gold-divider">
            <span style={{ color: 'var(--gold-500)', fontSize: '0.9rem' }}>✦</span>
          </div>
          <p>
            Whether celebrating Diwali, Rakhi, birthdays, weddings, or corporate milestones, our handcrafted gourmet gift boxes deliver pure delight.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
          }}
        >
          {hampers.map((h, idx) => (
            <div
              key={idx}
              className="card-hover"
              style={{
                backgroundColor: '#FFFDF9',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid rgba(234, 219, 194, 0.8)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/10',
                  overflow: 'hidden',
                  backgroundColor: 'var(--wine-950)',
                }}
              >
                <img
                  src={h.image}
                  alt={h.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/brand_cover.jpeg';
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                  <span className="badge-pill badge-gold" style={{ fontSize: '0.65rem' }}>
                    {h.tag}
                  </span>
                </div>
              </div>

              <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--wine-900)' }}>
                    {h.title}
                  </h3>
                </div>

                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', fontWeight: 600, color: 'var(--gold-600)', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>
                  {h.pieces}
                </div>

                <p style={{ color: 'var(--charcoal-600)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.75rem', flex: 1 }}>
                  {h.description}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                  <button
                    onClick={() => onSelectItem(h.item)}
                    className="btn btn-secondary"
                    style={{ padding: '0.7rem', fontSize: '0.8rem' }}
                  >
                    View Details
                  </button>
                  <a
                    href={`https://wa.me/918107142296?text=${encodeURIComponent(`Hi Seri Gourmet Kitchen, I want to inquire about gifting/ordering ${h.title}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ padding: '0.7rem', fontSize: '0.8rem' }}
                  >
                    Inquire / Order
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
