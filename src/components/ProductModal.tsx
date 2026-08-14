import React, { useEffect } from 'react';
import type { MenuItem } from '../types';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const imageSrc =
    item.local_images && item.local_images.length > 0
      ? item.local_images[0]
      : item.images && item.images.length > 0
      ? item.images[0]
      : '/images/brand_cover.jpeg';

  const whatsappMessage = encodeURIComponent(
    `Hi Seri — The Gourmet Kitchen, I would like to inquire about / order the following item:\n\n*Item:* ${item.name}\n${item.description ? `*Details:* ${item.description}\n` : ''}\nPlease let me know availability and pricing.`
  );

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        backgroundColor: 'rgba(37, 3, 11, 0.75)',
        backdropFilter: 'blur(10px)',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#FFFEFA',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          width: '100%',
          maxWidth: '720px',
          boxShadow: 'var(--shadow-xl)',
          border: '1px solid rgba(244, 235, 217, 0.9)',
          display: 'grid',
          gridTemplateColumns: '1fr',
          position: 'relative',
          animation: 'fadeIn 0.3s ease forwards',
        }}
        id="modal-grid"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 10,
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.1rem',
            color: 'var(--wine-900)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
          aria-label="Close dialog"
        >
          ✕
        </button>

        {/* Modal Image */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '4/3',
            backgroundColor: 'var(--wine-950)',
            overflow: 'hidden',
          }}
        >
          <img
            src={imageSrc}
            alt={item.name}
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/brand_cover.jpeg';
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '1rem',
              left: '1rem',
              display: 'flex',
              gap: '0.5rem',
            }}
          >
            <span className="badge-pill badge-veg">🌱 100% EGGLESS</span>
            {item.tag && <span className="badge-pill badge-gold">{item.tag}</span>}
          </div>
        </div>

        {/* Modal Content */}
        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              color: 'var(--wine-900)',
              marginBottom: '0.75rem',
              lineHeight: 1.2,
            }}
          >
            {item.name}
          </h2>

          <p
            style={{
              color: 'var(--charcoal-600)',
              fontSize: '1rem',
              lineHeight: 1.65,
              marginBottom: '1.75rem',
            }}
          >
            {item.description ||
              'Handcrafted with utmost care using artisanal European techniques and pure ingredients. Made 100% eggless daily at our Jaipur kitchen.'}
          </p>

          <div
            style={{
              backgroundColor: 'var(--cream-100)',
              borderRadius: 'var(--radius-sm)',
              padding: '1rem',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>✨</span>
            <div style={{ fontSize: '0.84rem', color: 'var(--charcoal-800)' }}>
              <strong>Fresh Batch Promise:</strong> Baked daily with French butter, Callebaut chocolate & pure vanilla extracts.
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <a
              href={`https://wa.me/918107142296?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ padding: '0.85rem 1rem', fontSize: '0.85rem' }}
            >
              <span>Order WhatsApp</span>
              <span style={{ fontSize: '1rem' }}>💬</span>
            </a>

            <a
              href="https://www.zomato.com/jaipur/seri-the-gourmet-kitchen-1-sodala/order"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              style={{ padding: '0.85rem 1rem', fontSize: '0.85rem' }}
            >
              <span>Order on Zomato</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          #modal-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          #modal-grid > div:first-of-type {
            aspect-ratio: auto !important;
            height: 100% !important;
          }
        }
      `}</style>
    </div>
  );
};
