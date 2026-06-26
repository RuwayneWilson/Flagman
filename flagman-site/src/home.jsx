import React from 'react';
import { Icon, Placeholder, LifestyleMock, ProductCard } from './atoms.jsx';
import { CATEGORIES, PRODUCTS, COMBOS, FAQS, TESTIMONIALS, USE_CASES, BENEFITS, GALLERY } from './data.jsx';

// Homepage sections
const Hero = ({ navigate, accent }) => (
  <section className="hero">
    <div className="container-wide">
      <div className="hero-grid">
        <div>
          <span className="pill" style={{ marginBottom: 20 }}><span style={{ width: 6, height: 6, background: 'var(--fg-black)', borderRadius: 999 }}/> Premium branded display, made in SA</span>
          <h1>Premium Branded Displays for Businesses That Need to Be Seen.</h1>
          <p className="hero-sub">Shop custom branded gazebos, banners, flags, umbrellas and event-ready combos, built for South African activations, expos, golf days and corporate events.</p>
          <div className="hero-ctas">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('shop')}>Shop Products <Icon name="arrowr" size={16}/></button>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('combos')}>View Monthly Specials</button>
            <button className="btn btn-ghost btn-lg" onClick={() => navigate('studio')}><Icon name="upload" size={14}/> Upload Your Design</button>
          </div>
          <div className="hero-trust">
            {[
              { icn: 'cart', t: 'Custom branded products' },
              { icn: 'shield', t: 'Online ordering available' },
              { icn: 'whatsapp', t: 'WhatsApp support' },
              { icn: 'package', t: 'Bulk & event orders' },
            ].map((it, i) => (
              <div key={i} className="hero-trust-item"><Icon name={it.icn} size={16}/> {it.t}</div>
            ))}
          </div>
        </div>
        <div>
          <div className="hero-visual" style={{ background: accent === 'beige' ? 'var(--bg-warm)' : 'var(--bg-soft)' }}>
            <LifestyleMock kind="gazebo" />
            <div className="float-card" style={{ top: 24, left: 24 }}>
              <div style={{ width: 36, height: 36, background: '#000', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><Icon name="palette" size={16}/></div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--fg-mute)' }}>Preview your branding</div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>Logo placed → ready</div>
              </div>
            </div>
            <div className="float-card" style={{ bottom: 24, right: 24 }}>
              <div style={{ width: 36, height: 36, background: 'var(--bg-warm)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="truck" size={16}/></div>
              <div>
                <div style={{ fontSize: 11, color: 'var(--fg-mute)' }}>Dispatch in</div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>7–10 working days</div>
              </div>
            </div>
            <div className="float-card" style={{ top: '46%', right: -16, padding: '10px 12px', background: '#000', color: '#fff' }}>
              <span className="mono" style={{ fontSize: 10, letterSpacing: '0.12em' }}>YOUR LOGO HERE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CategoryStrip = ({ navigate }) => (
  <section className="strip-section">
    <div className="container-wide">
      <div className="section-head" style={{ marginBottom: 22 }}>
        <div>
          <span className="eyebrow">Browse the studio</span>
          <h2 style={{ fontSize: 32, marginTop: 8 }}>Built for every kind of setup.</h2>
        </div>
        <a className="btn btn-ghost" onClick={() => navigate('shop')}>All categories <Icon name="arrowr" size={14}/></a>
      </div>
      <div className="strip">
        {CATEGORIES.map(c => (
          <div key={c.id} className="cat-card" onClick={() => navigate(c.id === 'combos' ? 'combos' : 'category', { id: c.id })}>
            <div className="ph" style={{ aspectRatio: '1/1' }}>
              <LifestyleMock src={c.img} />
            </div>
            <h4>{c.name}</h4>
            <p>{c.best}</p>
            <span className="arr">Explore <Icon name="arrowr" size={12}/></span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TrustBar = () => (
  <section style={{ padding: '0 0 24px' }}>
    <div className="container-wide">
      <div className="trust-row">
        {BENEFITS.map((b, i) => (
          <div key={i} className="trust-cell">
            <Icon name={b.icon} size={20}/>
            <div>
              <h5>{b.title}</h5>
              <p>{b.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CombosSection = ({ navigate, onAddCart, onWhatsApp }) => (
  <section className="section section-soft">
    <div className="container-wide">
      <div className="section-head">
        <div>
          <span className="eyebrow">Curated this month</span>
          <h2 style={{ marginTop: 8 }}>Monthly Branding Combos</h2>
          <p style={{ marginTop: 12 }}>Curated product bundles designed to help businesses show up professionally at events, activations, expos and outdoor promotions.</p>
        </div>
        <a className="btn btn-ghost" onClick={() => navigate('combos')}>See all combos <Icon name="arrowr" size={14}/></a>
      </div>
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
              <span className="price-from">From</span>
              <span className="price">{c.price}</span>
            </div>
            <div className="ctas">
              <button className="btn btn-primary" onClick={() => onAddCart({ id: c.id, name: c.name, price: c.price })}>Add to Cart</button>
              <button className="btn btn-secondary" onClick={() => navigate('combos')}>Buy Now</button>
            </div>
            <div className="wa-link">
              <a onClick={() => onWhatsApp(c)}>WhatsApp Enquiry</a> · <a>Request Quote</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FeaturedProducts = ({ navigate, onAddCart, onWhatsApp }) => {
  const [tab, setTab] = React.useState('best');
  const tabs = [
    { id: 'best', label: 'Best Sellers' },
    { id: 'latest', label: 'Latest Products' },
    { id: 'specials', label: 'Monthly Specials' },
    { id: 'events', label: 'Popular for Events' },
  ];
  const items = PRODUCTS.filter(p => p.tag === tab).slice(0, 4);
  return (
    <section className="section">
      <div className="container-wide">
        <div className="section-head">
          <div>
            <span className="eyebrow">Featured</span>
            <h2 style={{ marginTop: 8 }}>The product side of brand visibility.</h2>
          </div>
          <a className="btn btn-ghost" onClick={() => navigate('shop')}>Shop all products <Icon name="arrowr" size={14}/></a>
        </div>
        <div className="tab-row">
          {tabs.map(t => (
            <button key={t.id} className={`tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>{t.label}</button>
          ))}
        </div>
        <div className="product-grid">
          {items.map(p => (
            <ProductCard key={p.id} product={p} onOpen={() => navigate('product', { id: p.id })} onAddCart={onAddCart} onWhatsApp={onWhatsApp} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StudioCTA = ({ navigate }) => (
  <section className="section">
    <div className="container-wide">
      <div className="studio-cta">
        <div>
          <span className="pill" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', marginBottom: 16 }}><Icon name="spark" size={12}/> Preview Studio</span>
          <h2>Preview Your Brand Before You Order.</h2>
          <p>Upload your logo or artwork and see how it could look on selected Flagman products before sending your order or quote request. Drag, scale, rotate, then send the preview straight to our team.</p>
          <div className="ctas">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('studio')}>Open Design Preview Studio</button>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('studio')}><Icon name="upload" size={14}/> Upload Artwork</button>
          </div>
        </div>
        <div className="studio-preview">
          {/* mocked UI */}
          <div style={{ position: 'absolute', inset: 18, display: 'grid', gridTemplateColumns: '110px 1fr 110px', gap: 12 }}>
            <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 12, padding: 12 }}>
              <div className="mono" style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', marginBottom: 10 }}>PRODUCT</div>
              {['Gazebo','Banner','Flag','Umbrella'].map((t,i) => (
                <div key={t} style={{ padding: '8px 10px', borderRadius: 8, background: i===0 ? 'rgba(255,255,255,0.15)' : 'transparent', color: i===0 ? '#fff' : 'rgba(255,255,255,0.55)', fontSize: 11, marginBottom: 4 }}>{t}</div>
              ))}
            </div>
            <div style={{ background: '#fff', borderRadius: 12, position: 'relative', overflow: 'hidden' }}>
              <LifestyleMock kind="gazebo" />
              <div style={{ position: 'absolute', top: 16, left: 16, padding: '4px 8px', background: '#fff', borderRadius: 6, fontSize: 10, fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>LIVE PREVIEW</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 12, padding: 12 }}>
              <div className="mono" style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', marginBottom: 10 }}>CONTROLS</div>
              {['Scale','Rotate','Position'].map(t => (
                <div key={t} style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>{t}</div>
                  <div style={{ height: 3, background: 'rgba(255,255,255,0.2)', borderRadius: 999 }}>
                    <div style={{ width: '60%', height: '100%', background: '#fff', borderRadius: 999 }}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const UseCases = ({ navigate }) => (
  <section className="section">
    <div className="container-wide">
      <div className="section-head">
        <div>
          <span className="eyebrow">Where Flagman shows up</span>
          <h2 style={{ marginTop: 8 }}>Built for the places brands need to be seen.</h2>
        </div>
      </div>
      <div className="usecase-grid">
        {USE_CASES.map((u, i) => (
          <div key={i} className="usecase-card" onClick={() => navigate('shop')}>
            <LifestyleMock src={u.img} />
            <div className="overlay">
              <div>
                <h4>{u.name}</h4>
                <p>{u.detail}</p>
              </div>
              <Icon name="arrowr" size={16}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section className="section section-soft">
    <div className="container-wide">
      <div className="section-head">
        <div>
          <span className="eyebrow">How it works</span>
          <h2 style={{ marginTop: 8 }}>From idea to event-ready in four steps.</h2>
        </div>
      </div>
      <div className="steps" style={{ background: '#fff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--line)' }}>
        {[
          { t: 'Choose your product or combo', d: 'Pick from gazebos, flags, banners, umbrellas or a curated monthly combo.' },
          { t: 'Upload your artwork or logo', d: 'Drop in PDF, AI, EPS, SVG or a high-res PNG/JPG. Vector preferred.' },
          { t: 'Preview or approve your branding', d: 'Use the Design Preview Studio to see how it lands on the product.' },
          { t: 'Checkout online or chat via WhatsApp', d: 'Pay securely, request a quote, or finalise with our team on WhatsApp.' },
        ].map((s, i) => (
          <div key={i} className="step">
            <div className="num">0{i+1}</div>
            <h4>{s.t}</h4>
            <p>{s.d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Gallery = () => (
  <section className="section">
    <div className="container-wide">
      <div className="section-head">
        <div>
          <span className="eyebrow">Out in the field</span>
          <h2 style={{ marginTop: 8 }}>Built for brands that need to stand out.</h2>
        </div>
      </div>
      <div className="gallery">
        {GALLERY.map((t, i) => (
          <div key={i} className={`tile ${t.size}`}><LifestyleMock src={t.img} label={t.label}/></div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="section section-soft">
    <div className="container-wide">
      <div className="section-head">
        <div>
          <span className="eyebrow">Trusted by SA brands</span>
          <h2 style={{ marginTop: 8 }}>The team behind the setup.</h2>
        </div>
      </div>
      <div className="testimonials">
        {TESTIMONIALS.map((t, i) => (
          <div key={i} className="testimonial">
            <div className="quote">“{t.quote}”</div>
            <div className="who">
              <div className="avatar"/>
              <div>
                <div className="name">{t.name}</div>
                <div className="role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="section">
      <div className="container-wide">
        <div className="faq-grid">
          <div>
            <span className="eyebrow">Common questions</span>
            <h2 style={{ marginTop: 8, fontSize: 36 }}>Everything you need to know before ordering.</h2>
            <p style={{ color: 'var(--fg-graphite)', marginTop: 14 }}>Still unsure? Chat to our team on WhatsApp or request a quote, we respond within one working day.</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
              <a className="btn btn-secondary btn-sm" href="https://wa.me/27722109022"><Icon name="whatsapp" size={14}/> WhatsApp Us</a>
              <a className="btn btn-ghost btn-sm">Request a Quote</a>
            </div>
          </div>
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div key={i} className={`faq-item ${open === i ? 'open' : ''}`} onClick={() => setOpen(open === i ? -1 : i)}>
                <h4>{f.q} <span className="toggle"><Icon name={open === i ? 'minus' : 'plus'} size={14}/></span></h4>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = ({ navigate }) => (
  <section className="section">
    <div className="container-wide">
      <div className="final-cta">
        <span className="pill" style={{ marginBottom: 14, background: '#fff' }}>Ready when you are</span>
        <h2>Ready to build a branded setup that gets noticed?</h2>
        <p>Shop online, request a custom quote, or chat to our team on WhatsApp, most enquiries are quoted within one working day.</p>
        <div className="ctas">
          <button className="btn btn-primary btn-lg" onClick={() => navigate('shop')}>Shop Products</button>
          <button className="btn btn-secondary btn-lg">Request a Quote</button>
          <a className="btn btn-ghost btn-lg" href="https://wa.me/27722109022"><Icon name="whatsapp" size={14}/> Chat on WhatsApp</a>
        </div>
      </div>
    </div>
  </section>
);

const HomePage = ({ navigate, onAddCart, onWhatsApp, accent }) => (
  <main>
    <Hero navigate={navigate} accent={accent}/>
    <CategoryStrip navigate={navigate} />
    <TrustBar />
    <CombosSection navigate={navigate} onAddCart={onAddCart} onWhatsApp={onWhatsApp}/>
    <FeaturedProducts navigate={navigate} onAddCart={onAddCart} onWhatsApp={onWhatsApp}/>
    <StudioCTA navigate={navigate}/>
    <UseCases navigate={navigate}/>
    <HowItWorks />
    <Gallery />
    <Testimonials />
    <FAQ />
    <FinalCTA navigate={navigate}/>
  </main>
);

export { HomePage };
