import React from 'react';
import type { MenuItem } from '../types';

interface SignatureHighlightsProps {
  onSelectItem: (item: MenuItem) => void;
}

export const SignatureHighlights: React.FC<SignatureHighlightsProps> = ({ onSelectItem }) => {
  const signatures = [
    {
      title: 'French Macaron Collection',
      tag: 'CHEF SIGNATURE',
      description: 'Airy almond meringue shells with silky Belgian chocolate ganaches, lemon curds, and salted caramel.',
      image: '/images/menu/ctl_750527209_3849d8b1648fab62055ffb5819388220.png',
      fallbackImage: '/images/brand_cover.jpeg',
      item: {
        id: 'ctl_750527209',
        name: 'The Macaroon Box [12 Pieces]',
        description: 'A box of colour, crunch and celebration. Each macaron at Serí is made with finesse from golden caramel and rich chocolate to bright lemon and crunchy biscoff.',
        tag: 'Chef Special',
        is_veg: true,
        images: ['/images/menu/ctl_750527209_3849d8b1648fab62055ffb5819388220.png'],
        local_images: ['/images/menu/ctl_750527209_3849d8b1648fab62055ffb5819388220.png'],
      } as MenuItem,
    },
    {
      title: 'Tres Leches & Dessert Tubs',
      tag: 'VIRAL FAVORITE',
      description: 'Sponge cake soaked in three decadent milks, topped with fresh vanilla cream and Belgian chocolate shavings.',
      image: '/images/menu/ctl_737522118_5a9638f4b2b4314dc501aa6fe5c4d068.jpeg',
      fallbackImage: '/images/brand_cover.jpeg',
      item: {
        id: 'ctl_737522118',
        name: 'Mocha Tres Leches Tub',
        description: 'A soft vanilla sponge soaked in rich chocolate milk with coffee notes, finished with light cream and a delicate cocoa dust.',
        tag: 'Bestseller',
        is_veg: true,
        images: ['/images/menu/ctl_737522118_5a9638f4b2b4314dc501aa6fe5c4d068.jpeg'],
        local_images: ['/images/menu/ctl_737522118_5a9638f4b2b4314dc501aa6fe5c4d068.jpeg'],
      } as MenuItem,
    },
    {
      title: 'Handcrafted Bombolonis',
      tag: 'ITALIAN BRIOCHE',
      description: 'Fluffy, pillowy brioche doughnuts generously loaded with creamy Nutella, Biscoff, or fresh fruit fillings.',
      image: '/images/menu/ctl_743792305_f68190d41b2f53c0d4bed430b6d1c714.jpeg',
      fallbackImage: '/images/brand_cover.jpeg',
      item: {
        id: 'ctl_743792305',
        name: 'Nutella Bomboloni',
        description: 'Soft, pillowy Italian bomboloni generously filled with creamy Nutella and lightly dusted with sugar.',
        tag: 'Must Try',
        is_veg: true,
        images: ['/images/menu/ctl_743792305_f68190d41b2f53c0d4bed430b6d1c714.jpeg'],
        local_images: ['/images/menu/ctl_743792305_f68190d41b2f53c0d4bed430b6d1c714.jpeg'],
      } as MenuItem,
    },
    {
      title: 'Guilt-Free & Healthy Bakes',
      tag: 'MONKFRUIT & GLUTEN FREE',
      description: 'Indulge without compromise. Sweetened with natural monkfruit, almond flour, and zero refined sugar.',
      image: '/images/menu/ctl_758868484_fd034be637d9441c41d57cbd2cde984c.jpg',
      fallbackImage: '/images/brand_cover.jpeg',
      item: {
        id: 'ctl_758868484',
        name: 'Gluten Free Sugar Free Brownie',
        description: 'Soft, chocolatey and melts in your mouth. Sweetened with monk fruit and premium sugar-free chocolate.',
        tag: 'Healthy Bake',
        is_veg: true,
        images: ['/images/menu/ctl_758868484_fd034be637d9441c41d57cbd2cde984c.jpg'],
        local_images: ['/images/menu/ctl_758868484_fd034be637d9441c41d57cbd2cde984c.jpg'],
      } as MenuItem,
    },
  ];

  return (
    <section id="signatures" style={{ padding: '6rem 0', backgroundColor: 'var(--cream-100)' }}>
      <div className="container">
        <div className="section-header">
          <span className="subheading">SIGNATURE CREATIONS</span>
          <h2>The Pâtisserie Highlights</h2>
          <div className="gold-divider">
            <span style={{ color: 'var(--gold-500)', fontSize: '0.9rem' }}>✦</span>
          </div>
          <p>
            Experience our crowd favorites — each recipe refined through hundreds of trials to achieve perfection in texture, aroma, and taste.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
          }}
        >
          {signatures.map((sig, idx) => (
            <div
              key={idx}
              className="card-hover"
              style={{
                backgroundColor: '#FFFDF9',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid rgba(234, 219, 194, 0.7)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Image Container */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/11',
                  overflow: 'hidden',
                  backgroundColor: 'var(--wine-950)',
                }}
              >
                <img
                  src={sig.image}
                  alt={sig.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = sig.fallbackImage;
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                  }}
                >
                  <span className="badge-pill badge-gold" style={{ fontSize: '0.65rem' }}>
                    {sig.tag}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.4rem',
                    color: 'var(--wine-900)',
                    marginBottom: '0.6rem',
                  }}
                >
                  {sig.title}
                </h3>
                <p
                  style={{
                    color: 'var(--charcoal-600)',
                    fontSize: '0.9rem',
                    lineHeight: 1.55,
                    marginBottom: '1.5rem',
                    flex: 1,
                  }}
                >
                  {sig.description}
                </p>

                <button
                  onClick={() => onSelectItem(sig.item)}
                  className="btn btn-secondary"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    fontSize: '0.82rem',
                  }}
                >
                  <span>Explore Item & Details</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
