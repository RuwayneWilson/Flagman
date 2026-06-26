import React from 'react';
import { Icon, LifestyleMock } from './atoms.jsx';
import { COMBOS } from './data.jsx';

// Combos / Monthly Specials page
const CombosPage = ({ navigate, onAddCart, onWhatsApp }) => {
  return (
    <main>
      <section className="cat-hero" style={{ paddingBottom: 56 }}>
        <div className="container-wide">
          <div className="breadcrumbs"><a onClick={() => navigate('home')}>Home</a> · Monthly Combos</div>
          <div style={{ marginTop: 20, textAlign: 'center', maxWidth: 760, margin: '20px auto 0' }}>
            <span className="eyebrow">Updated monthly · Curated by our team</span>
            <h1 style={{ marginTop: 14 }}>Monthly Branding Combos</h1>
            <p style={{ color: 'var(--fg-graphite)', marginTop: 14 }}>Premium branded display bundles for businesses that need a complete event-ready setup. Each combo is a complete kit, gazebos, flags, banners, table cloths and more, packed and ready to go.</p>
            <div style={{ display: 'inline-flex', gap: 8, marginTop: 22, flexWrap: 'wrap', justifyContent: 'center' }}>
              <button className="btn btn-primary">Shop All Combos</button>
              <button className="btn btn-secondary"><Icon name="whatsapp" size={14}/> Request Custom Combo</button>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: '0 0 56px' }}>
        <div className="container-wide">
          <div className="combos-grid">
            {COMBOS.map(c => (
              <div key={c.id} className="combo-card">
                <div className="ph" style={{ aspectRatio: '4/3' }}>
                  <LifestyleMock src={c.img} />
                </div>
                <div className="badge-row">
                  <span className="pill pill-dark">Monthly Special</span>
                  <span className="pill">{c.bestFor.replace('Best for ','').split(',')[0]}</span>
                </div>
                <h3>{c.name}</h3>
                <ul className="list">
                  {c.items.map((it, i) => (
                    <li key={i}><Icon name="check" size={14}/> <span>{it}</span></li>
                  ))}
                </ul>
                <div className="price-row">
                  <span className="price-from">Combo from</span>
                  <span className="price">{c.price}</span>
                </div>
                <div className="ctas">
                  <button className="btn btn-primary" onClick={() => onAddCart({ id: c.id, name: c.name, price: c.price })}>Add to Cart</button>
                  <button className="btn btn-secondary">Buy Now</button>
                </div>
                <div className="wa-link"><a onClick={() => onWhatsApp(c)}>WhatsApp Enquiry</a> · <a>Request Quote</a> · <a onClick={() => navigate('studio')}>Upload Artwork</a></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-wide">
          <div className="section-head">
            <div>
              <span className="eyebrow">Compare</span>
              <h2 style={{ marginTop: 8 }}>Which combo fits your event?</h2>
            </div>
          </div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr repeat(3, 1fr)', borderBottom: '1px solid var(--line)' }}>
              <div style={{ padding: 24, background: 'var(--bg-soft)' }}><span className="eyebrow">Feature</span></div>
              {COMBOS.map(c => (
                <div key={c.id} style={{ padding: 24, borderLeft: '1px solid var(--line)' }}>
                  <h4 style={{ fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 500 }}>{c.name}</h4>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginTop: 8 }}>{c.price}</div>
                </div>
              ))}
            </div>
            {[
              ['Gazebo included', ['1x 3m', '1x 3m', '1x 6m']],
              ['Flags', ['2x feather', '4x feather', 'No']],
              ['Banners', ['1x roll-up', '1x roll-up', '2x roll-up']],
              ['Furniture', ['Table cloth', 'No', '4 chairs, 2 cloths']],
              ['Banner wall', ['No', 'No', '1x straight']],
              ['Best for', ['Activations', 'Golf Days', 'Expos']],
              ['Lead time', ['7 to 10 days', '7 to 10 days', '10 to 14 days']],
            ].map(([f, vals]) => (
              <div key={f} style={{ display: 'grid', gridTemplateColumns: '1.4fr repeat(3, 1fr)', borderBottom: '1px solid var(--line)' }}>
                <div style={{ padding: '18px 24px', fontSize: 13.5, color: 'var(--fg-graphite)' }}>{f}</div>
                {vals.map((v, i) => (
                  <div key={i} style={{ padding: '18px 24px', borderLeft: '1px solid var(--line)', fontSize: 14 }}>{v}</div>
                ))}
              </div>
            ))}
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr repeat(3, 1fr)' }}>
              <div style={{ padding: 18 }}/>
              {COMBOS.map(c => (
                <div key={c.id} style={{ padding: 18, borderLeft: '1px solid var(--line)' }}>
                  <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={() => onAddCart({ id: c.id, name: c.name, price: c.price })}>Add to Cart</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export { CombosPage };
