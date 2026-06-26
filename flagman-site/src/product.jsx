import React from 'react';
import { Icon, LifestyleMock, ProductCard } from './atoms.jsx';
import { PRODUCTS } from './data.jsx';

// Product detail page
const ProductPage = ({ navigate, params, onAddCart, onWhatsApp }) => {
  const product = PRODUCTS.find(p => p.id === params.id) || PRODUCTS[0];
  const siblings = PRODUCTS.filter(p => p.cat === product.cat && p.id !== product.id);
  const thumbs = [product.img, ...siblings.map(s => s.img)].slice(0, 4);
  while (thumbs.length < 4) thumbs.push(product.img);
  const [size, setSize] = React.useState('3 x 3 m');
  const [material, setMaterial] = React.useState('600D Oxford');
  const [print, setPrint] = React.useState('Full colour');
  const [qty, setQty] = React.useState(1);
  const [activeImg, setActiveImg] = React.useState(0);
  const [tab, setTab] = React.useState('details');

  return (
    <main>
      <div className="container-wide" style={{ padding: '24px 28px 0' }}>
        <div className="breadcrumbs">
          <a onClick={() => navigate('home')}>Home</a> · <a onClick={() => navigate('shop')}>Shop</a> · <a onClick={() => navigate('category', { id: product.cat })}>{product.cat}</a> · {product.name}
        </div>
      </div>
      <div className="container-wide">
        <div className="pdp-grid">
          <div className="pdp-gallery">
            <div className="pdp-thumbs">
              {thumbs.map((src, i) => (
                <div key={i} className={`pdp-thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
                  <LifestyleMock src={src} />
                </div>
              ))}
            </div>
            <div className="pdp-main">
              <LifestyleMock src={thumbs[activeImg] || product.img} />
            </div>
          </div>
          <div className="pdp-info">
            <div className="pdp-meta">
              <span style={{ display: 'inline-flex', gap: 4, color: 'var(--fg-black)' }}>
                {[1,2,3,4,5].map(i => <Icon key={i} name="star" size={14} stroke={0}/>)}
              </span>
              <span>{product.rating} · {product.reviews} reviews</span>
              <span>·</span>
              <span>SKU FM-{product.id.toUpperCase()}</span>
            </div>
            <h1 style={{ marginTop: 14 }}>{product.name}</h1>
            <p style={{ color: 'var(--fg-graphite)', marginTop: 12, maxWidth: 520 }}>
              A premium {product.cat === 'gazebos' ? 'fully-printed pop-up gazebo' : product.cat === 'banners' ? 'pull-up banner with stand and carry bag' : 'branded display product'}, built for South African events. Printed in-house, packed and ready to dispatch within 7–10 working days of artwork approval.
            </p>
            <div className="price">{product.from && <span style={{ fontSize: 13, color: 'var(--fg-mute)', marginRight: 6 }}>from</span>}{product.price}</div>
            <div style={{ fontSize: 12.5, color: 'var(--fg-mute)' }}>Excl. VAT · Nationwide SA delivery</div>

            <div className="pdp-options">
              <div className="opt-group">
                <div className="label">Size</div>
                <div className="swatches">
                  {['3 x 3 m','4.5 x 3 m','6 x 3 m','Custom'].map(s => (
                    <button key={s} className={`swatch ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="opt-group">
                <div className="label">Material</div>
                <div className="swatches">
                  {['600D Oxford','Premium PVC','Heavy Canvas'].map(s => (
                    <button key={s} className={`swatch ${material === s ? 'active' : ''}`} onClick={() => setMaterial(s)}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="opt-group">
                <div className="label">Print</div>
                <div className="swatches">
                  {['Full colour','Single colour','Logo only'].map(s => (
                    <button key={s} className={`swatch ${print === s ? 'active' : ''}`} onClick={() => setPrint(s)}>{s}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="qty-row">
              <div className="qty">
                <button onClick={() => setQty(Math.max(1, qty - 1))}><Icon name="minus" size={14}/></button>
                <span>{qty}</span>
                <button onClick={() => setQty(qty + 1)}><Icon name="plus" size={14}/></button>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('studio')}><Icon name="upload" size={14}/> Upload Artwork</button>
              <span style={{ fontSize: 12.5, color: 'var(--fg-mute)' }}>or send later, your call.</span>
            </div>

            <div className="pdp-ctas">
              <button className="btn btn-primary btn-lg" style={{ justifyContent: 'center' }} onClick={() => onAddCart({ ...product, size, qty })}><Icon name="cart" size={16}/> Add to Cart, {product.price}</button>
              <div className="pdp-row-ctas">
                <button className="btn btn-secondary">Buy Now</button>
                <button className="btn btn-wa" onClick={() => onWhatsApp(product)}><Icon name="whatsapp" size={14}/> WhatsApp Enquiry</button>
                <button className="btn btn-ghost">Request Quote</button>
              </div>
            </div>

            <div className="pdp-features">
              {[
                { icn: 'truck', t: 'Nationwide delivery', s: '7–10 working days from approval' },
                { icn: 'shield', t: 'Artwork checked', s: 'Reviewed before we print' },
                { icn: 'refresh', t: 'Free reprint policy', s: 'If we print incorrectly' },
                { icn: 'whatsapp', t: 'WhatsApp support', s: 'Real humans, fast replies' },
              ].map((f, i) => (
                <div key={i} className="pdp-feature">
                  <Icon name={f.icn} size={16}/>
                  <div>
                    <div style={{ fontWeight: 500 }}>{f.t}</div>
                    <div style={{ color: 'var(--fg-mute)', fontSize: 12 }}>{f.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section style={{ padding: '40px 0 80px' }}>
        <div className="container-wide">
          <div className="tab-row">
            {[
              { id: 'details', l: 'Product details' },
              { id: 'specs', l: 'Specifications' },
              { id: 'artwork', l: 'Artwork requirements' },
              { id: 'ship', l: 'Shipping' },
              { id: 'faq', l: 'FAQs' },
            ].map(t => (
              <button key={t.id} className={`tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>{t.l}</button>
            ))}
          </div>
          <div className="card" style={{ padding: 36, borderRadius: 'var(--radius-lg)' }}>
            {tab === 'details' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 40 }}>
                <div>
                  <h3 style={{ fontSize: 24, marginBottom: 14 }}>What's in the box</h3>
                  <ul style={{ paddingLeft: 18, color: 'var(--fg-graphite)', lineHeight: 1.9 }}>
                    <li>1x Branded canopy (full colour print)</li>
                    <li>1x Aluminium frame with carry bag</li>
                    <li>4x Ground stakes & 4x ropes</li>
                    <li>1x Set-up guide & artwork approval sheet</li>
                  </ul>
                  <h3 style={{ fontSize: 24, marginTop: 28, marginBottom: 14 }}>Why it works</h3>
                  <p style={{ color: 'var(--fg-graphite)' }}>Designed for South African outdoor conditions. Heavy-duty frame, weather-resistant canopy and a print process tuned for vivid logos that hold up in sun and rain.</p>
                </div>
                <div className="soft" style={{ padding: 22, borderRadius: 14 }}>
                  <div className="eyebrow" style={{ marginBottom: 12 }}>At a glance</div>
                  {[
                    ['Production lead time', '7–10 working days'],
                    ['Minimum order', '1 unit'],
                    ['Reprint policy', 'Free if we error'],
                    ['Best for', 'Activations, expos, golf days'],
                  ].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px dashed var(--silver-soft)', fontSize: 13.5 }}>
                      <span style={{ color: 'var(--fg-mute)' }}>{k}</span><span style={{ fontWeight: 500 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {tab === 'specs' && (
              <div style={{ columnCount: 2, columnGap: 40 }}>
                {[
                  ['Frame', 'Aluminium hex tubing, powder-coated'],
                  ['Canopy', '600D Oxford, water-resistant'],
                  ['Print method', 'Dye sublimation, full colour'],
                  ['Footprint', '3000 x 3000 mm'],
                  ['Peak height', '3200 mm'],
                  ['Weight', '24 kg (incl. carry bag)'],
                  ['Set-up time', '~ 4 minutes, 2 people'],
                  ['Warranty', '12 months on frame'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--line)', fontSize: 13.5, breakInside: 'avoid' }}>
                    <span style={{ color: 'var(--fg-mute)' }}>{k}</span><span style={{ fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </div>
            )}
            {tab === 'artwork' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 40 }}>
                <div>
                  <h3 style={{ fontSize: 24, marginBottom: 14 }}>Artwork we love to receive</h3>
                  <p style={{ color: 'var(--fg-graphite)' }}>Vector files (PDF, AI, EPS, SVG) are preferred. If you only have raster art, send the highest resolution PNG/JPG available, 300 dpi at output size.</p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 14 }}>
                    {['PDF','AI','EPS','SVG','PNG','JPG'].map(t => <span key={t} className="pill">{t}</span>)}
                  </div>
                </div>
                <div className="soft" style={{ padding: 22, borderRadius: 14 }}>
                  <Icon name="file" size={20}/>
                  <h4 style={{ fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 500, marginTop: 10 }}>Need help with artwork?</h4>
                  <p style={{ fontSize: 13, color: 'var(--fg-graphite)', margin: '8px 0 14px' }}>Our studio can rebuild your logo for print at a small once-off fee. Speak to us before ordering.</p>
                  <button className="btn btn-secondary btn-sm">Talk to our studio</button>
                </div>
              </div>
            )}
            {tab === 'ship' && (
              <div>
                <h3 style={{ fontSize: 24, marginBottom: 14 }}>Production & delivery</h3>
                <p style={{ color: 'var(--fg-graphite)', maxWidth: 720 }}>We produce in-house in Johannesburg and dispatch nationwide via courier. Standard turnaround is 7–10 working days from artwork approval. Rush orders are possible, speak to our team on WhatsApp.</p>
              </div>
            )}
            {tab === 'faq' && (
              <div className="faq-list">
                {[
                  { q: 'Can I order without final artwork?', a: 'Yes. Place the order, we will email you a brief and review your artwork before production.' },
                  { q: 'Is there a bulk discount?', a: 'Yes, on orders of 3+ units. Contact us for a custom quote.' },
                  { q: 'Can I see a printed proof first?', a: 'Digital proofs are standard. Physical proofs are available at additional cost for very large orders.' },
                ].map((f, i) => (
                  <div key={i} className="faq-item open">
                    <h4>{f.q}</h4>
                    <p>{f.a}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container-wide">
          <div className="section-head">
            <div>
              <span className="eyebrow">Related</span>
              <h2 style={{ marginTop: 8 }}>You might also need.</h2>
            </div>
          </div>
          <div className="product-grid">
            {PRODUCTS.filter(p => p.id !== product.id).slice(0, 4).map(p => (
              <ProductCard key={p.id} product={p} onOpen={() => navigate('product', { id: p.id })} onAddCart={onAddCart} onWhatsApp={onWhatsApp}/>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export { ProductPage };
