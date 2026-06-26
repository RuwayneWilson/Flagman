// About / Contact / Artwork Guidelines / Blog
const { Icon, LifestyleMock } = window;

const AboutPage = ({ navigate }) => (
  <main>
    <section className="about-hero container-wide">
      <span className="eyebrow">About Flagman</span>
      <h1 style={{ marginTop: 14 }}>We help South African businesses show up to be seen.</h1>
      <p style={{ color: 'var(--fg-graphite)', fontSize: 18, maxWidth: 720, marginTop: 18 }}>Flagman is a Johannesburg-based branded display studio. We print, build and ship the gazebos, flags, banners, umbrellas and event furniture that brands rely on to look serious in public.</p>
    </section>
    <section style={{ padding: '0 0 80px' }}>
      <div className="container-wide">
        <div style={{ aspectRatio: '21/9', borderRadius: 'var(--radius-xl)', overflow: 'hidden', background: 'var(--bg-soft)' }}>
          <LifestyleMock kind="media" label="THE FLAGMAN STUDIO"/>
        </div>
      </div>
    </section>
    <section className="section section-soft">
      <div className="container-wide">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 56 }}>
          <h2 style={{ fontSize: 36 }}>The Flagman approach.</h2>
          <div>
            {[
              { t: 'Printed in-house', d: 'We don\'t outsource print. Every Flagman gazebo, flag and banner is produced and quality-checked under one Johannesburg roof.' },
              { t: 'Designed for SA conditions', d: 'Our materials are spec\'d for South African sun, wind and rain, and our frames are built to be set up and packed down repeatedly.' },
              { t: 'Real people, fast answers', d: 'WhatsApp, email, phone, most quotes go out within one working day. No call centres, no scripts.' },
              { t: 'Built for repeat clients', d: 'Most of our business is corporates and agencies coming back season after season for activations, expos and golf days.' },
            ].map((p, i) => (
              <div key={i} style={{ padding: '22px 0', borderTop: '1px solid var(--silver-soft)' }}>
                <h4 style={{ fontFamily: 'var(--font-body)', fontSize: 18, fontWeight: 500 }}>{p.t}</h4>
                <p style={{ marginTop: 8, color: 'var(--fg-graphite)' }}>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="container-wide">
        <div className="trust-row">
          {[
            { n: '12+', l: 'Years branding SA events' },
            { n: '2,400+', l: 'Activations supplied' },
            { n: '7–10', l: 'Working days, standard turnaround' },
            { n: '4.9 / 5', l: 'Avg. customer rating' },
          ].map((s, i) => (
            <div key={i} className="trust-cell" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 44, lineHeight: 1 }}>{s.n}</div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginTop: 6 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </main>
);

const ContactPage = () => (
  <main className="container-wide" style={{ padding: '32px 28px 80px' }}>
    <div className="breadcrumbs">Home · Contact</div>
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56, marginTop: 18 }}>
      <div>
        <span className="eyebrow">Talk to the studio</span>
        <h1 style={{ fontSize: 44, marginTop: 10 }}>Tell us what you're branding.</h1>
        <p style={{ color: 'var(--fg-graphite)', marginTop: 12, maxWidth: 520 }}>Whether it's a single pull-up or a full expo build, send us the brief and we'll come back with a quote and timeline within one working day.</p>
        <form onSubmit={(e) => e.preventDefault()} style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <input className="input" placeholder="Full name"/>
            <input className="input" placeholder="Company"/>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <input className="input" placeholder="Email" type="email"/>
            <input className="input" placeholder="Phone / WhatsApp"/>
          </div>
          <select className="select">
            <option>I'm interested in… (select category)</option>
            <option>Branded Gazebos</option>
            <option>Branded Flags</option>
            <option>Branded Banners</option>
            <option>Branded Umbrellas</option>
            <option>Branded Chairs, Tables & Cloths</option>
            <option>Country & Corporate Flags</option>
            <option>Monthly Combos</option>
          </select>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <input className="input" placeholder="Quantity"/>
            <select className="select"><option>Do you have artwork?</option><option>Yes, vector ready</option><option>Yes, raster only</option><option>No, need help</option></select>
          </div>
          <label className="upload-zone">
            <Icon name="upload" size={20}/>
            <div style={{ fontSize: 13, fontWeight: 500, marginTop: 6 }}>Upload artwork (optional)</div>
            <div className="small">PDF, AI, EPS, SVG, PNG, JPG</div>
            <input type="file" style={{ display: 'none' }}/>
          </label>
          <textarea className="input" rows="4" placeholder="Tell us about the event / activation"/>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-primary btn-lg">Send Enquiry</button>
            <a className="btn btn-secondary btn-lg" href="https://wa.me/27722109022"><Icon name="whatsapp" size={14}/> WhatsApp instead</a>
          </div>
        </form>
      </div>
      <aside style={{ position: 'sticky', top: 100, alignSelf: 'start' }}>
        <div className="card" style={{ padding: 28, borderRadius: 'var(--radius-lg)' }}>
          <h4 style={{ fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 500, marginBottom: 14 }}>The studio</h4>
          <div style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--fg-graphite)' }}>
            <div><Icon name="location" size={14}/> 14 Activation Way, Johannesburg</div>
            <div><Icon name="chat" size={14}/> sales@flagman.co.za</div>
            <div><Icon name="whatsapp" size={14}/> +27 72 210 9022</div>
            <div><Icon name="package" size={14}/> 010 500 7333</div>
          </div>
          <hr className="divider" style={{ margin: '20px 0' }}/>
          <div className="eyebrow" style={{ marginBottom: 8 }}>Hours</div>
          <div style={{ fontSize: 13, color: 'var(--fg-graphite)' }}>Mon–Fri · 08:00 – 17:00<br/>Sat · 09:00 – 13:00<br/>Sun · Closed</div>
        </div>
        <div className="card" style={{ padding: 22, marginTop: 14, borderRadius: 'var(--radius-lg)', background: 'var(--bg-warm)', border: 0 }}>
          <h4 style={{ fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 500 }}>Urgent event?</h4>
          <p style={{ fontSize: 13, color: 'var(--fg-graphite)', margin: '6px 0 12px' }}>Tight timelines happen. WhatsApp us, most rush orders are scoped within the hour.</p>
          <a className="btn btn-primary btn-sm" href="https://wa.me/27722109022"><Icon name="whatsapp" size={14}/> Rush enquiry</a>
        </div>
      </aside>
    </div>
  </main>
);

const ArtworkPage = ({ navigate }) => (
  <main className="container-wide" style={{ padding: '32px 28px 80px' }}>
    <div className="breadcrumbs">Home · Artwork Guidelines</div>
    <div style={{ marginTop: 18, maxWidth: 760 }}>
      <span className="eyebrow">Getting artwork right</span>
      <h1 style={{ fontSize: 48, marginTop: 12 }}>Artwork Guidelines.</h1>
      <p style={{ color: 'var(--fg-graphite)', marginTop: 14, fontSize: 17 }}>How to send us your logo or design so we can print it sharp, true-to-colour and on-spec. If you're unsure, skip ahead and WhatsApp us, we'll guide you through it.</p>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 36 }}>
      {[
        { t: 'Accepted files', d: 'PDF, AI, EPS, SVG, PNG, JPG. Vector files preferred for any logo or text.' },
        { t: 'Resolution', d: '300 dpi at output size for raster files. Vector is resolution-independent.' },
        { t: 'Colour', d: "Send CMYK if possible. We'll convert RGB and confirm any critical brand colours before printing." },
        { t: 'Bleed & safe area', d: 'Add 5 mm bleed and keep critical artwork 20 mm inside the trim.' },
        { t: 'Fonts', d: 'Convert text to outlines, or send fonts with the artwork file.' },
        { t: 'Upload', d: 'Upload at checkout, in the Design Preview Studio, or email/WhatsApp.' },
      ].map((s, i) => (
        <div key={i} className="card" style={{ padding: 24, borderRadius: 'var(--radius)' }}>
          <h4 style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 500 }}>{s.t}</h4>
          <p style={{ color: 'var(--fg-mute)', marginTop: 8, fontSize: 13.5 }}>{s.d}</p>
        </div>
      ))}
    </div>
    <section className="section">
      <div className="card" style={{ padding: 36, borderRadius: 'var(--radius-lg)', background: 'var(--bg-soft)', border: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36, alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Quick tip</span>
            <h2 style={{ fontSize: 32, marginTop: 8 }}>Vector beats raster.</h2>
            <p style={{ color: 'var(--fg-graphite)', marginTop: 12 }}>Vector files (PDF, AI, EPS, SVG) scale to any size without losing sharpness. If you only have a raster logo, send the highest-resolution version you have and we'll review it before printing.</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
              <button className="btn btn-primary btn-sm" onClick={() => navigate('studio')}>Try the Preview Studio</button>
              <a className="btn btn-secondary btn-sm" href="https://wa.me/27722109022"><Icon name="whatsapp" size={14}/> Ask us</a>
            </div>
          </div>
          <div style={{ aspectRatio: '4/3', borderRadius: 14, overflow: 'hidden' }}>
            <LifestyleMock kind="banner"/>
          </div>
        </div>
      </div>
    </section>
  </main>
);

const BlogPage = ({ navigate }) => (
  <main className="container-wide" style={{ padding: '32px 28px 80px' }}>
    <div className="breadcrumbs">Home · Blog</div>
    <h1 style={{ fontSize: 44, marginTop: 14 }}>Field notes from the studio.</h1>
    <p style={{ color: 'var(--fg-graphite)', marginTop: 8, maxWidth: 560 }}>Briefs, lessons and case studies from SA activations, expos and golf days.</p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginTop: 32 }}>
      {[
        ['Planning a golf day setup', '6 min read', 'flag'],
        ['What "vector" really means', '4 min read', 'banner'],
        ['Activation checklist, JHB summer', '8 min read', 'gazebo'],
        ['Why fabric beats PVC for indoor banners', '5 min read', 'media'],
        ['Bulk branding without the chaos', '7 min read', 'chair'],
        ['Choosing umbrellas for outdoor patios', '4 min read', 'umbrella'],
      ].map(([t, m, k], i) => (
        <article key={i} className="card" style={{ overflow: 'hidden', borderRadius: 'var(--radius)' }}>
          <div className="ph" style={{ aspectRatio: '4/3' }}><LifestyleMock kind={k}/></div>
          <div style={{ padding: 20 }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>{m}</div>
            <h3 style={{ fontSize: 20, lineHeight: 1.2 }}>{t}</h3>
            <p style={{ color: 'var(--fg-mute)', marginTop: 8, fontSize: 13 }}>A short, practical guide from our studio team.</p>
            <a style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 500 }}>Read article <Icon name="arrowr" size={12}/></a>
          </div>
        </article>
      ))}
    </div>
  </main>
);

window.AboutPage = AboutPage;
window.ContactPage = ContactPage;
window.ArtworkPage = ArtworkPage;
window.BlogPage = BlogPage;
