import React from 'react';
import type { MenuItem } from '../types';

interface MenuGridProps {
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
}

export const MenuGrid: React.FC<MenuGridProps> = ({ items, onSelectItem }) => {
  if (items.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          backgroundColor: '#FFFDF9',
          borderRadius: 'var(--radius-lg)',
          border: '1px dashed rgba(79, 9, 27, 0.2)',
          maxWidth: '540px',
          margin: '0 auto',
        }}
      >
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🧁</div>
        <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', color: 'var(--wine-900)', marginBottom: '0.5rem' }}>
          No Matching Delights Found
        </h3>
        <p style={{ color: 'var(--charcoal-600)', fontSize: '0.95rem' }}>
          Try clearing your search terms or selecting a different category to view our freshly baked offerings.
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '2rem',
      }}
    >
      {items.map((item) => {
        const imageSrc =
          item.local_images && item.local_images.length > 0
            ? item.local_images[0]
            : item.images && item.images.length > 0
            ? item.images[0]
            : '/images/brand_cover.jpeg';

        return (
          <div
            key={item.id}
            className="card-hover"
            onClick={() => onSelectItem(item)}
            style={{
              backgroundColor: '#FFFDF9',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid rgba(234, 219, 194, 0.75)',
              display: 'flex',
              flexDirection: 'column',
              cursor: 'pointer',
              position: 'relative',
            }}
          >
            {/* Image Wrap */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '4/3',
                overflow: 'hidden',
                backgroundColor: 'var(--wine-950)',
              }}
            >
              <img
                src={imageSrc}
                alt={item.name}
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/brand_cover.jpeg';
                }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.45s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1.0)')}
              />

              {/* Badges Over Image */}
              <div
                style={{
                  position: 'absolute',
                  top: '0.85rem',
                  left: '0.85rem',
                  display: 'flex',
                  gap: '0.4rem',
                }}
              >
                <span className="badge-pill badge-veg" style={{ fontSize: '0.65rem', padding: '0.25rem 0.65rem' }}>
                  🌱 100% VEG
                </span>
                {item.tag && (
                  <span className="badge-pill badge-gold" style={{ fontSize: '0.65rem', padding: '0.25rem 0.65rem' }}>
                    {item.tag}
                  </span>
                )}
              </div>
            </div>

            {/* Content Body */}
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  color: 'var(--wine-900)',
                  marginBottom: '0.5rem',
                  lineHeight: 1.25,
                }}
              >
                {item.name}
              </h3>

              <p
                style={{
                  color: 'var(--charcoal-600)',
                  fontSize: '0.86rem',
                  lineHeight: 1.5,
                  marginBottom: '1.25rem',
                  flex: 1,
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {item.description || 'Authentic artisanal preparation with premium ingredients. 100% eggless.'}
              </p>

              {/* Card Footer Action */}
              <div
                style={{
                  borderTop: '1px solid rgba(79, 9, 27, 0.07)',
                  paddingTop: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--wine-800)',
                    letterSpacing: '0.04em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  View Details
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>

                <span
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--cream-200)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--wine-900)',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s ease',
                  }}
                >
                  💬
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
