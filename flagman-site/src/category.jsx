import React from 'react';
import { Icon, ProductCard, LifestyleMock } from './atoms.jsx';
import { PRODUCTS, CATEGORIES, COMBOS, FAQS } from './data.jsx';

// Category landing page
const CategoryPage = ({ navigate, params, onAddCart, onWhatsApp }) => {
  const cat = CATEGORIES.find(c => c.id === params.id) || CATEGORIES[2];
  const items = PRODUCTS.filter(p => p.cat === cat.id);
  const heroCopy = {
    banners: { h: 'Banners and Roll-ups that read at a glance.', s: 'A-frames, popper banners and roll-up banners, printed in vivid colour on premium materials.' },
    flags: { h: 'Branded Flags built for visibility and wind.', s: 'Feather, teardrop and telescopic flags, designed for activations, golf days and retail forecourts.' },
    gazebos: { h: 'Branded Gazebos for outdoor activations, events and corporate promotions.', s: 'Full-colour printed canopies on heavy-duty aluminium and steel frames. Ready in 7 to 10 working days.' },
    walls: { h: 'Display Walls and Booths that own the room.', s: 'Curved and straight banner walls plus fabric pop-up booths for expos and media backdrops.' },
    furniture: { h: 'Furniture and Counters for event-ready setups.', s: 'Director chairs, folding tables, stretch cloths and promotional counters, branded with your logo.' },
    umbrellas: { h: 'Branded Umbrellas for patios, bars and corporate gifting.', s: 'Six and eight sided printed canopies with sturdy frames and weighted bases.' },
  }[cat.id] || { h: cat.name, s: cat.best };
  const mockKind = ({banners:'banner',flags:'flag',gazebos:'gazebo',chairs:'chair',umbrellas:'umbrella',corporate:'flag',combos:'media'})[cat.id];

  return (
    <main>
      <section className="cat-hero">
        <div className="container-wide">
          <div className="breadcrumbs"><a onClick={() => navigate('home')}>Home</a> · <a onClick={() => navigate('shop')}>Shop</a> · {cat.name}</div>
          <div className="cat-hero-grid" style={{ marginTop: 18 }}>
            <div>
              <span className="eyebrow">{cat.count}+ products in this category</span>
              <h1 style={{ marginTop: 12 }}>{heroCopy.h}</h1>
              <p>{heroCopy.s}</p>
              <div className="ctas">
                <button className="btn btn-primary">Shop {cat.name}</button>
                <button className="btn btn-secondary" onClick={() => navigate('studio')}><Icon name="upload" size={14}/> Upload Your Design</button>
                <a className="btn btn-ghost" href="https://wa.me/27722109022"><Icon name="whatsapp" size={14}/> WhatsApp for Bulk Pricing</a>
              </div>
            </div>
            <div className="cat-hero-visual">
              <LifestyleMock src={cat.img} />
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '32px 0 16px' }}>
        <div className="container-wide">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
            <div className="tab-row" style={{ marginBottom: 0 }}>
              {['All','Best for outdoor','Indoor','Premium fabric','Budget-friendly'].map((t, i) => (
                <button key={t} className={`tab ${i === 0 ? 'active' : ''}`}>{t}</button>
              ))}
            </div>
            <select className="select" style={{ width: 200 }}>
              <option>Sort by: Popularity</option>
              <option>Latest</option>
              <option>Price: low to high</option>
            </select>
          </div>
          <div className="product-grid">
            {(items.length ? items : PRODUCTS.slice(0,8)).map(p => (
              <ProductCard key={p.id} product={p} onOpen={() => navigate('product', { id: p.id })} onAddCart={onAddCart} onWhatsApp={onWhatsApp}/>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <div className="section-head">
            <div>
              <span className="eyebrow">Best for</span>
              <h2 style={{ marginTop: 8 }}>Where this category shines.</h2>
            </div>
          </div>
          <div className="strip">
            {['Outdoor activations','Golf days','Corporate events','Retail forecourts'].map((u, i) => (
              <div key={u} className="cat-card">
                <div className="ph" style={{ aspectRatio: '4/3' }}>
                  <LifestyleMock src={cat.img} />
                </div>
                <h4>{u}</h4>
                <p>Tailored {cat.name.toLowerCase()} setups designed for the moment.</p>
                <span className="arr">View setups <Icon name="arrowr" size={12}/></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-wide">
          <div className="section-head">
            <div>
              <span className="eyebrow">Pair it with</span>
              <h2 style={{ marginTop: 8 }}>Related Monthly Combos.</h2>
            </div>
            <a className="btn btn-ghost" onClick={() => navigate('combos')}>All combos <Icon name="arrowr" size={14}/></a>
          </div>
          <div className="combos-grid">
            {COMBOS.map(c => (
              <div key={c.id} className="combo-card">
                <div className="ph" style={{ aspectRatio: '4/3' }}>
                  <LifestyleMock src={c.img} />
                </div>
                <div className="badge-row"><span className="pill pill-dark">Monthly Special</span></div>
                <h3>{c.name}</h3>
                <div className="price-row"><span className="price-from">From</span><span className="price">{c.price}</span></div>
                <button className="btn btn-secondary" onClick={() => navigate('combos')} style={{ justifyContent: 'center' }}>View Combo</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <div className="faq-grid">
            <div>
              <span className="eyebrow">Questions</span>
              <h2 style={{ fontSize: 36, marginTop: 8 }}>About {cat.name.toLowerCase()}.</h2>
              <p style={{ color: 'var(--fg-graphite)', marginTop: 14 }}>Speak to our team about bulk orders, custom sizes and event timelines.</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
                <a className="btn btn-secondary btn-sm"><Icon name="whatsapp" size={14}/> WhatsApp Quote</a>
                <a className="btn btn-ghost btn-sm">Request a Quote</a>
              </div>
            </div>
            <div className="faq-list">
              {FAQS.slice(0, 4).map((f, i) => (
                <div key={i} className="faq-item open">
                  <h4>{f.q}</h4>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export { CategoryPage };
