import { useState, useMemo } from 'react';
import menuDataRaw from './data/menu.json';
import type { MenuCategory, MenuItem } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStory } from './components/BrandStory';
import { SignatureHighlights } from './components/SignatureHighlights';
import { CategoryNav } from './components/CategoryNav';
import { MenuGrid } from './components/MenuGrid';
import { ProductModal } from './components/ProductModal';
import { CustomCakeStudio } from './components/CustomCakeStudio';
import { HampersSection } from './components/HampersSection';
import { VisitUs } from './components/VisitUs';
import { Reviews } from './components/Reviews';
import { Footer } from './components/Footer';

export function App() {
  const menuData = menuDataRaw as MenuCategory[];
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalItem, setActiveModalItem] = useState<MenuItem | null>(null);

  // Extract all distinct category names
  const categoryNames = useMemo(() => {
    return menuData.map((c) => c.category_name);
  }, [menuData]);

  // Extract all items flattened
  const allItems = useMemo(() => {
    const items: MenuItem[] = [];
    menuData.forEach((c) => {
      items.push(...c.items);
    });
    return items;
  }, [menuData]);

  // Filter items based on selected category & search query
  const filteredItems = useMemo(() => {
    let list: MenuItem[] = [];
    if (selectedCategory === 'All') {
      list = allItems;
    } else {
      const catObj = menuData.find((c) => c.category_name === selectedCategory);
      list = catObj ? catObj.items : [];
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (it) =>
          it.name.toLowerCase().includes(q) ||
          (it.description && it.description.toLowerCase().includes(q)) ||
          (it.tag && it.tag.toLowerCase().includes(q)) ||
          (it.subcategory && it.subcategory.toLowerCase().includes(q))
      );
    }

    return list;
  }, [selectedCategory, searchQuery, menuData, allItems]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* 1. Header & Navigation */}
      <Navbar />

      <main style={{ flex: 1 }}>
        {/* 2. Hero Section (Chicago Pastry Style) */}
        <Hero />

        {/* 3. Our Story & Brand Pillars */}
        <BrandStory />

        {/* 4. Signature Highlights Showcase */}
        <SignatureHighlights onSelectItem={(item) => setActiveModalItem(item)} />

        {/* 5. Complete Interactive Menu Section */}
        <section id="menu" style={{ padding: '6rem 0', backgroundColor: 'var(--cream-50)' }}>
          <div className="container">
            <div className="section-header">
              <span className="subheading">THE COMPLETE COLLECTION</span>
              <h2>Explore Our Fresh Daily Bakes</h2>
              <div className="gold-divider">
                <span style={{ color: 'var(--gold-500)', fontSize: '0.9rem' }}>✦</span>
              </div>
              <p>
                Browse through 14 pâtisserie categories with 67 handcrafted recipes. Every single item is 100% vegetarian & baked fresh with pure French butter and Belgian chocolate.
              </p>
            </div>

            {/* Category Filter & Search Bar */}
            <CategoryNav
              categories={categoryNames}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            {/* Product Cards Grid */}
            <MenuGrid
              items={filteredItems}
              onSelectItem={(item) => setActiveModalItem(item)}
            />
          </div>
        </section>

        {/* 6. Bespoke Custom Cake Studio */}
        <CustomCakeStudio />

        {/* 7. Luxury Gift Hampers Section */}
        <HampersSection onSelectItem={(item) => setActiveModalItem(item)} />

        {/* 8. Studio Visit, Hours & Delivery Locator */}
        <VisitUs />

        {/* 9. Customer Reviews & Community */}
        <Reviews />
      </main>

      {/* 10. Footer */}
      <Footer />

      {/* Product Detail Modal */}
      <ProductModal
        item={activeModalItem}
        onClose={() => setActiveModalItem(null)}
      />
    </div>
  );
}

export default App;
