import React from 'react';
import { Icon } from './icons.jsx';
import { CATEGORIES } from './data.jsx';
import { LifestyleMock } from './atoms.jsx';

// Header, mega menu, footer, announcement bar
const AnnouncementBar = () => (
  <div className="announce">
    <div className="container-wide">
      <div className="announce-inner">
        <div className="announce-links">
          <a href="mailto:sales@flagman.co.za">sales@flagman.co.za</a>
          <a href="https://wa.me/27722109022">WhatsApp +27 72 210 9022</a>
          <span className="announce-meta">·</span>
          <a href="tel:0105007333">Call 010 500 7333</a>
        </div>
        <div className="announce-meta">
          <span>Nationwide SA delivery</span>
          <span>·</span>
          <span>Quote in 1 working day</span>
        </div>
      </div>
    </div>
  </div>
);

const MegaMenu = ({ onClose, onNavigate }) => (
  <div className="mega" onMouseLeave={onClose}>
    <div className="container-wide">
      <div className="mega-inner">
        <div>
          <div className="eyebrow" style={{ marginBottom: 18 }}>Shop by category</div>
          <div className="mega-cats">
            {CATEGORIES.map(c => (
              <a key={c.id} className="mega-cat" onClick={() => { onNavigate('category', { id: c.id }); onClose(); }}>
                <div className="mega-thumb"><Icon name={c.icon} size={24}/></div>
                <div>
                  <h5>{c.name}</h5>
                  <p>{c.best}</p>
                </div>
              </a>
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <a className="btn btn-secondary btn-sm" onClick={() => { onNavigate('shop'); onClose(); }}>Shop All Products <Icon name="arrowr" size={14}/></a>
          </div>
        </div>
        <div className="mega-feature">
          <span className="pill pill-dark" style={{ marginBottom: 14 }}>Monthly Special</span>
          <h3 style={{ fontSize: 26, lineHeight: 1.1, marginBottom: 10, maxWidth: 320 }}>Activation Combo, Compact</h3>
          <p style={{ color: 'var(--fg-graphite)', fontSize: 13.5, margin: '0 0 14px', maxWidth: 320 }}>Gazebo, 2x feather flags, roll-up and table cloth. Event-ready in one carton.</p>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 14 }}>R 9,490</div>
          <a className="btn btn-primary btn-sm" onClick={() => { onNavigate('combos'); onClose(); }}>View Combo <Icon name="arrowr" size={14}/></a>
          <div style={{ position: 'absolute', right: -24, bottom: -24, width: 220, height: 220, opacity: 0.5 }}>
            <LifestyleMock kind="gazebo" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Header = ({ route, navigate, cartCount, onSearch, openSearch }) => {
  const [megaOpen, setMegaOpen] = React.useState(false);
  const navItems = [
    { id: 'shop', label: 'Shop', hasMega: true },
    { id: 'combos', label: 'Monthly Combos' },
    { id: 'studio', label: 'Design Preview Studio' },
    { id: 'artwork', label: 'Artwork Guidelines' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];
  return (
    <header className="hdr">
      <div className="container-wide">
        <div className="hdr-inner">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <a className="logo" onClick={() => navigate('home')}>
              <span className="logo-mark">F</span>
              <span>Flagman</span>
            </a>
          </div>
          <nav className="nav">
            {navItems.map(it => (
              <a
                key={it.id}
                className={`nav-item ${it.hasMega ? 'has-mega' : ''} ${route.name === it.id ? 'active' : ''}`}
                onMouseEnter={() => it.hasMega && setMegaOpen(true)}
                onClick={() => { setMegaOpen(false); navigate(it.id); }}
              >
                {it.label}
                {it.hasMega && <Icon name="chev" size={14}/>}
              </a>
            ))}
          </nav>
          <div className="hdr-actions">
            <button className="icon-btn" title="Search" onClick={openSearch}><Icon name="search" size={16}/></button>
            <button className="icon-btn" title="Account"><Icon name="user" size={16}/></button>
            <button className="icon-btn" title="Cart" onClick={() => navigate('cart')}>
              <Icon name="cart" size={16}/>
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>
            <a className="btn btn-secondary btn-sm" href="https://wa.me/27722109022" target="_blank" rel="noopener">
              <Icon name="whatsapp" size={14}/> WhatsApp
            </a>
          </div>
        </div>
      </div>
      {megaOpen && <MegaMenu onClose={() => setMegaOpen(false)} onNavigate={navigate} />}
    </header>
  );
};

const Footer = ({ navigate }) => (
  <footer className="footer">
    <div className="container-wide">
      <div className="footer-grid">
        <div>
          <a className="logo" style={{ color: '#fff' }}>
            <span className="logo-mark">F</span> Flagman
          </a>
          <p style={{ marginTop: 18, maxWidth: 320, fontSize: 13.5 }}>Premium branded displays for South African businesses that need to be seen, gazebos, flags, banners, umbrellas, chairs and event-ready combos.</p>
          <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.55)', fontSize: 12.5 }}>
            <Icon name="location" size={14}/> Johannesburg, South Africa
          </div>
        </div>
        <div>
          <h5>Shop</h5>
          <ul>
            {CATEGORIES.slice(0, 6).map(c => (
              <li key={c.id}><a onClick={() => navigate('category', { id: c.id })}>{c.name}</a></li>
            ))}
            <li><a onClick={() => navigate('shop')}>All Products</a></li>
          </ul>
        </div>
        <div>
          <h5>Tools</h5>
          <ul>
            <li><a onClick={() => navigate('studio')}>Design Preview Studio</a></li>
            <li><a onClick={() => navigate('artwork')}>Artwork Guidelines</a></li>
            <li><a onClick={() => navigate('combos')}>Monthly Combos</a></li>
            <li><a>Request a Quote</a></li>
            <li><a>Bulk Pricing</a></li>
          </ul>
        </div>
        <div>
          <h5>Company</h5>
          <ul>
            <li><a onClick={() => navigate('about')}>About Flagman</a></li>
            <li><a onClick={() => navigate('blog')}>Blog</a></li>
            <li><a onClick={() => navigate('contact')}>Contact</a></li>
            <li><a>Delivery & Production</a></li>
            <li><a>Terms & Returns</a></li>
          </ul>
        </div>
        <div>
          <h5>Stay in the loop</h5>
          <p style={{ fontSize: 13.5, marginTop: -6 }}>Monthly combos, new products and SA event ideas. No spam.</p>
          <form className="news-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="you@company.co.za" />
            <button>Subscribe</button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2026 Flagman (Pty) Ltd. Distinctly Branded. Clearly Seen.</div>
        <div>VAT-registered SA supplier · PayFast · Yoco · EFT</div>
      </div>
    </div>
  </footer>
);

const SearchOverlay = ({ open, onClose, onNavigate }) => {
  const [q, setQ] = React.useState('');
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 100, padding: '60px 24px' }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{ maxWidth: 720, margin: '0 auto', background: '#fff', borderRadius: 18, padding: 22, boxShadow: '0 24px 60px rgba(0,0,0,0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 4px 16px', borderBottom: '1px solid var(--line)' }}>
          <Icon name="search" size={18}/>
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search gazebos, banners, flags…" style={{ flex: 1, border: 0, outline: 'none', fontSize: 16, fontFamily: 'inherit' }}/>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>Esc</button>
        </div>
        <div style={{ paddingTop: 14 }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>Popular</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Branded Gazebo 3x3m','Pull-up Banner','Teardrop Flag','Stretch Table Cloth','Golf Day Combo'].map(t => (
              <button key={t} className="btn btn-ghost btn-sm" onClick={() => { onNavigate('shop'); onClose(); }}>{t}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export { Header, Footer, AnnouncementBar, SearchOverlay };
