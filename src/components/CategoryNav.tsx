import React from 'react';

interface CategoryNavProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div style={{ marginBottom: '3rem' }}>
      {/* Search Input Bar */}
      <div
        style={{
          maxWidth: '520px',
          margin: '0 auto 2rem auto',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#FFFDF9',
            borderRadius: 'var(--radius-full)',
            padding: '0.65rem 1.25rem',
            border: '1.5px solid rgba(79, 9, 27, 0.15)',
            boxShadow: 'var(--shadow-sm)',
            transition: 'border-color 0.2s ease',
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--wine-800)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ marginRight: '0.75rem', opacity: 0.7 }}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>

          <input
            type="text"
            placeholder="Search cakes, macarons, croissants, bombolonis..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              color: 'var(--charcoal-900)',
            }}
          />

          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--charcoal-400)',
                cursor: 'pointer',
                fontSize: '1.2rem',
                padding: '0 4px',
              }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Horizontal Category Scrollable Navigation */}
      <div
        style={{
          display: 'flex',
          gap: '0.65rem',
          overflowX: 'auto',
          paddingBottom: '1rem',
          paddingTop: '0.25rem',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          justifyContent: 'flex-start',
        }}
      >
        <button
          onClick={() => onSelectCategory('All')}
          style={{
            ...pillStyle,
            backgroundColor: selectedCategory === 'All' ? 'var(--wine-800)' : '#FFFDF9',
            color: selectedCategory === 'All' ? 'var(--cream-100)' : 'var(--charcoal-800)',
            borderColor: selectedCategory === 'All' ? 'var(--wine-800)' : 'rgba(79, 9, 27, 0.12)',
            boxShadow: selectedCategory === 'All' ? '0 4px 14px rgba(79, 9, 27, 0.25)' : 'none',
          }}
        >
          All Offerings (67)
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            style={{
              ...pillStyle,
              backgroundColor: selectedCategory === cat ? 'var(--wine-800)' : '#FFFDF9',
              color: selectedCategory === cat ? 'var(--cream-100)' : 'var(--charcoal-800)',
              borderColor: selectedCategory === cat ? 'var(--wine-800)' : 'rgba(79, 9, 27, 0.12)',
              boxShadow: selectedCategory === cat ? '0 4px 14px rgba(79, 9, 27, 0.25)' : 'none',
            }}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

const pillStyle: React.CSSProperties = {
  whiteSpace: 'nowrap',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.82rem',
  fontWeight: 600,
  padding: '0.65rem 1.35rem',
  borderRadius: 'var(--radius-full)',
  border: '1px solid transparent',
  cursor: 'pointer',
  transition: 'all 0.25s ease',
  flexShrink: 0,
};
