import React, { useState } from 'react';

export const CustomCakeStudio: React.FC = () => {
  const [occasion, setOccasion] = useState('Birthday');
  const [flavor, setFlavor] = useState('Belgian Chocolate Ganache');
  const [size, setSize] = useState('1.0 Kg');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');

  const occasions = ['Birthday', 'Wedding', 'Anniversary', 'Baby Shower', 'Corporate Milestone', 'Custom Celebration'];
  const flavors = [
    'Belgian Chocolate Ganache',
    'Mango Vanilla Sponge',
    'Midnight Crunch & Butterscotch',
    'Red Velvet & Cream Cheese',
    'Lotus Biscoff Layered',
    'Classic Black Forest Ganache',
    'Exotic Mixed Seasonal Fruit',
  ];
  const sizes = ['0.5 Kg', '1.0 Kg', '1.5 Kg', '2.0 Kg', '2-Tier Bespoke (3+ Kg)'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `🎂 *Custom Cake Inquiry — Seri The Gourmet Kitchen*\n\n` +
        `• *Occasion:* ${occasion}\n` +
        `• *Flavor:* ${flavor}\n` +
        `• *Size / Weight:* ${size}\n` +
        (date ? `• *Required By Date:* ${date}\n` : '') +
        (notes ? `• *Design & Inscription Notes:* ${notes}\n` : '') +
        `\nPlease share availability, pricing, and consultation details.`
    );
    window.open(`https://wa.me/918107142296?text=${msg}`, '_blank');
  };

  return (
    <section id="custom-cakes" style={{ padding: '6rem 0', backgroundColor: 'var(--wine-900)', color: 'var(--cream-100)' }}>
      <div className="container">
        <div className="section-header">
          <span className="subheading" style={{ color: 'var(--gold-300)' }}>
            BESPOKE CELEBRATION STUDIO
          </span>
          <h2 style={{ color: 'var(--cream-100)' }}>Design Your Dream Celebration Cake</h2>
          <div className="gold-divider">
            <span style={{ color: 'var(--gold-300)', fontSize: '0.9rem' }}>✦</span>
          </div>
          <p style={{ color: 'var(--cream-300)' }}>
            From minimalist vintage lambeth piping to multi-tiered floral wedding cakes — our chefs craft 100% eggless celebration masterpieces customized to your vision.
          </p>
        </div>

        <div
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            backgroundColor: 'rgba(37, 3, 11, 0.65)',
            backdropFilter: 'blur(16px)',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem',
            border: '1px solid rgba(243, 220, 155, 0.25)',
            boxShadow: 'var(--shadow-xl)',
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {/* Step 1: Occasion */}
            <div>
              <label style={labelStyle}>1. Select Occasion</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '0.5rem' }}>
                {occasions.map((occ) => (
                  <button
                    type="button"
                    key={occ}
                    onClick={() => setOccasion(occ)}
                    style={{
                      ...choiceButtonStyle,
                      backgroundColor: occasion === occ ? 'var(--gold-500)' : 'rgba(255, 255, 255, 0.08)',
                      color: occasion === occ ? 'var(--wine-950)' : 'var(--cream-200)',
                      fontWeight: occasion === occ ? 700 : 500,
                    }}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Flavor */}
            <div>
              <label style={labelStyle}>2. Choose Signature Flavor</label>
              <select
                value={flavor}
                onChange={(e) => setFlavor(e.target.value)}
                style={selectStyle}
              >
                {flavors.map((f) => (
                  <option key={f} value={f} style={{ color: 'black' }}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            {/* Step 3: Size & Date */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
              <div>
                <label style={labelStyle}>3. Size / Weight</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                  {sizes.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSize(s)}
                      style={{
                        ...choiceButtonStyle,
                        padding: '0.5rem 1rem',
                        fontSize: '0.8rem',
                        backgroundColor: size === s ? 'var(--gold-500)' : 'rgba(255, 255, 255, 0.08)',
                        color: size === s ? 'var(--wine-950)' : 'var(--cream-200)',
                        fontWeight: size === s ? 700 : 500,
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={labelStyle}>4. Required By Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  style={{
                    ...selectStyle,
                    marginTop: '0.5rem',
                    colorScheme: 'dark',
                  }}
                />
              </div>
            </div>

            {/* Step 4: Notes */}
            <div>
              <label style={labelStyle}>5. Design Theme, Colors & Custom Inscriptions</label>
              <textarea
                rows={3}
                placeholder="E.g., Vintage floral piping with pastel pink and gold touches, text: 'Happy 25th Birthday Rhea'..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                style={{
                  ...selectStyle,
                  marginTop: '0.5rem',
                  resize: 'vertical',
                }}
              />
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className="btn btn-gold"
              style={{
                width: '100%',
                padding: '1.1rem',
                fontSize: '1rem',
                marginTop: '0.75rem',
              }}
            >
              <span>Submit Custom Cake Inquiry on WhatsApp</span>
              <span style={{ fontSize: '1.2rem' }}>💬</span>
            </button>

            <p style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--cream-400)', marginTop: '-0.5rem' }}>
              ✦ Direct consultation with our head pastry chef. 100% pure vegetarian.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

const labelStyle: React.CSSProperties = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.85rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: 'var(--gold-300)',
};

const choiceButtonStyle: React.CSSProperties = {
  fontFamily: 'var(--font-sans)',
  fontSize: '0.82rem',
  padding: '0.6rem 1.2rem',
  borderRadius: 'var(--radius-full)',
  border: '1px solid rgba(243, 220, 155, 0.3)',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
};

const selectStyle: React.CSSProperties = {
  width: '100%',
  backgroundColor: 'rgba(255, 255, 255, 0.08)',
  border: '1px solid rgba(243, 220, 155, 0.3)',
  borderRadius: 'var(--radius-sm)',
  padding: '0.8rem 1rem',
  color: 'var(--cream-100)',
  fontFamily: 'var(--font-body)',
  fontSize: '0.95rem',
  outline: 'none',
};
