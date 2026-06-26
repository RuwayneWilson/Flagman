import React from 'react';
import { Icon, ProductCard } from './atoms.jsx';
import { PRODUCTS, CATEGORIES } from './data.jsx';

// Shop page
const ShopPage = ({ navigate, onAddCart, onWhatsApp }) => {
  const [sort, setSort] = React.useState('popularity');
  const [activeCats, setActiveCats] = React.useState([]);
  const filtered = activeCats.length ? PRODUCTS.filter(p => activeCats.includes(p.cat)) : PRODUCTS;
  return (
    <main className="container-wide" style={{ padding: '32px 28px 64px' }}>
      <div className="breadcrumbs"><a onClick={() => navigate('home')}>Home</a> · Shop</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', margin: '14px 0 28px', gap: 24, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: 44, lineHeight: 1.05 }}>All Products</h1>
          <p style={{ color: 'var(--fg-graphite)', marginTop: 8, maxWidth: 540 }}>The complete Flagman catalogue, gazebos, flags, banners, umbrellas, branded furniture and ready-to-ship monthly combos.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--fg-mute)' }}>{filtered.length} products</span>
          <select className="select" style={{ width: 200 }} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="popularity">Sort by: Popularity</option>
            <option value="latest">Latest</option>
            <option value="priceup">Price: low to high</option>
            <option value="pricedown">Price: high to low</option>
          </select>
        </div>
      </div>
      <div className="shop-grid">
        <aside className="filters">
          <div style={{ position: 'relative' }}>
            <input className="input" placeholder="Search products" style={{ paddingLeft: 38 }}/>
            <span style={{ position: 'absolute', left: 14, top: 14, color: 'var(--fg-mute)', pointerEvents: 'none' }}><Icon name="search" size={14}/></span>
          </div>
          <div className="filter-group">
            <h5>Category</h5>
            {CATEGORIES.map(c => (
              <label key={c.id}>
                <span><input type="checkbox" checked={activeCats.includes(c.id)} onChange={() => setActiveCats(activeCats.includes(c.id) ? activeCats.filter(x => x !== c.id) : [...activeCats, c.id])}/> {c.name}</span>
                <span className="count">{c.count}</span>
              </label>
            ))}
          </div>
          <div className="filter-group">
            <h5>Price</h5>
            <input type="range" min="0" max="30000" defaultValue="15000" style={{ width: '100%', accentColor: '#000' }}/>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--fg-mute)', marginTop: 6 }}>
              <span>R 0</span><span>R 30,000+</span>
            </div>
          </div>
          <div className="filter-group">
            <h5>Use Case</h5>
            {['Activations','Golf Days','Expos','Corporate Events','Retail'].map(u => (
              <label key={u}><span><input type="checkbox"/> {u}</span></label>
            ))}
          </div>
          <div className="filter-group">
            <h5>Artwork</h5>
            <label><span><input type="checkbox"/> Vector artwork ready</span></label>
            <label><span><input type="checkbox"/> Needs design help</span></label>
          </div>
        </aside>
        <div>
          <div className="product-grid">
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onOpen={() => navigate('product', { id: p.id })} onAddCart={onAddCart} onWhatsApp={onWhatsApp}/>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export { ShopPage };
