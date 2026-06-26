import React from 'react';
import { Icon } from './icons.jsx';
import { Header, Footer, AnnouncementBar, SearchOverlay } from './chrome.jsx';
import { HomePage } from './home.jsx';
import { ShopPage } from './shop.jsx';
import { CategoryPage } from './category.jsx';
import { ProductPage } from './product.jsx';
import { CombosPage } from './combos.jsx';
import { StudioPage } from './studio.jsx';
import { CartPage } from './cart.jsx';
import { AboutPage, ContactPage, ArtworkPage, BlogPage } from './about.jsx';
import { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakSelect, TweakColor, TweakToggle, TweakSlider, TweakButton } from './tweaks/TweaksPanel.jsx';

// App entry, routing + global state + Tweaks
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroAccent": "soft",
  "headingFont": "Questrial",
  "bodyFont": "Inter",
  "showAnnouncement": true,
  "stickyMobileCart": true,
  "useBeigeFinal": true,
  "compactSpacing": false
}/*EDITMODE-END*/;

const App = () => {
  const [route, setRoute] = React.useState({ name: 'home', params: {} });
  const [cart, setCart] = React.useState([]);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply font tweaks live
  React.useEffect(() => {
    document.documentElement.style.setProperty('--font-display', `'${t.headingFont}', system-ui, sans-serif`);
    document.documentElement.style.setProperty('--font-body', `'${t.bodyFont}', system-ui, sans-serif`);
    document.documentElement.style.setProperty('--section-py', t.compactSpacing ? '56px' : '80px');
  }, [t.headingFont, t.bodyFont, t.compactSpacing]);

  const navigate = (name, params = {}) => {
    setRoute({ name, params });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => setToast(null), 2200);
  };

  const onAddCart = (item) => {
    setCart(prev => [...prev, { ...item, qty: item.qty || 1 }]);
    showToast(`Added “${item.name}” to cart`);
  };
  const onWhatsApp = (item) => {
    showToast(`WhatsApp draft prepared for ${item.name || 'your order'}`);
  };

  const cartCount = cart.reduce((s, it) => s + (it.qty || 1), 0);

  const renderRoute = () => {
    switch (route.name) {
      case 'home': return <HomePage navigate={navigate} onAddCart={onAddCart} onWhatsApp={onWhatsApp} accent={t.heroAccent}/>;
      case 'shop': return <ShopPage navigate={navigate} onAddCart={onAddCart} onWhatsApp={onWhatsApp}/>;
      case 'category': return <CategoryPage navigate={navigate} params={route.params} onAddCart={onAddCart} onWhatsApp={onWhatsApp}/>;
      case 'product': return <ProductPage navigate={navigate} params={route.params} onAddCart={onAddCart} onWhatsApp={onWhatsApp}/>;
      case 'combos': return <CombosPage navigate={navigate} onAddCart={onAddCart} onWhatsApp={onWhatsApp}/>;
      case 'studio': return <StudioPage navigate={navigate} onAddCart={onAddCart} onWhatsApp={onWhatsApp}/>;
      case 'cart': return <CartPage navigate={navigate} cart={cart} setCart={setCart} onWhatsApp={onWhatsApp}/>;
      case 'about': return <AboutPage navigate={navigate}/>;
      case 'contact': return <ContactPage/>;
      case 'artwork': return <ArtworkPage navigate={navigate}/>;
      case 'blog': return <BlogPage navigate={navigate}/>;
      default: return <HomePage navigate={navigate} onAddCart={onAddCart} onWhatsApp={onWhatsApp} accent={t.heroAccent}/>;
    }
  };

  return (
    <>
      {t.showAnnouncement && <AnnouncementBar/>}
      <Header route={route} navigate={navigate} cartCount={cartCount} openSearch={() => setSearchOpen(true)}/>
      {renderRoute()}
      <Footer navigate={navigate}/>

      {/* Mobile sticky CTA */}
      {t.stickyMobileCart && (
        <div className="mobile-sticky">
          <button className="btn btn-primary" onClick={() => navigate('shop')}>Shop</button>
          <button className="btn btn-secondary" onClick={() => navigate('cart')}><Icon name="cart" size={14}/> Cart{cartCount > 0 ? ` (${cartCount})` : ''}</button>
          <a className="btn btn-ghost" href="https://wa.me/27722109022"><Icon name="whatsapp" size={14}/></a>
        </div>
      )}

      {/* WhatsApp FAB (desktop) */}
      <a className="wa-fab" href="https://wa.me/27722109022" target="_blank" rel="noopener" style={{ display: window.innerWidth > 980 ? 'inline-flex' : 'none' }}>
        <Icon name="whatsapp" size={16}/> Chat with us
      </a>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate}/>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: 90, left: '50%', transform: 'translateX(-50%)',
          background: 'var(--fg-black)', color: '#fff', padding: '12px 18px',
          borderRadius: 999, fontSize: 13.5, zIndex: 200, boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        }}>{toast}</div>
      )}

      {/* TWEAKS panel */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Type system">
          <TweakSelect label="Headings" value={t.headingFont} options={[
            { value: 'Questrial', label: 'Questrial' },
            { value: 'Space Grotesk', label: 'Space Grotesk' },
            { value: 'Inter', label: 'Inter' },
          ]} onChange={(v) => setTweak('headingFont', v)}/>
          <TweakSelect label="Body" value={t.bodyFont} options={[
            { value: 'Inter', label: 'Inter' },
            { value: 'Space Grotesk', label: 'Space Grotesk' },
          ]} onChange={(v) => setTweak('bodyFont', v)}/>
        </TweakSection>
        <TweakSection label="Layout">
          <TweakRadio label="Hero accent" value={t.heroAccent} options={[
            { value: 'soft', label: 'Light gray' },
            { value: 'beige', label: 'Sandstone' },
          ]} onChange={(v) => setTweak('heroAccent', v)}/>
          <TweakToggle label="Announcement bar" value={t.showAnnouncement} onChange={(v) => setTweak('showAnnouncement', v)}/>
          <TweakToggle label="Mobile sticky CTA" value={t.stickyMobileCart} onChange={(v) => setTweak('stickyMobileCart', v)}/>
          <TweakToggle label="Compact spacing" value={t.compactSpacing} onChange={(v) => setTweak('compactSpacing', v)}/>
        </TweakSection>
        <TweakSection label="Jump to page">
          <TweakButton label="Home" onClick={() => navigate('home')}/>
          <TweakButton label="Shop" onClick={() => navigate('shop')}/>
          <TweakButton label="Category: Gazebos" onClick={() => navigate('category', { id: 'gazebos' })}/>
          <TweakButton label="Product detail" onClick={() => navigate('product', { id: 'gaz3' })}/>
          <TweakButton label="Monthly Combos" onClick={() => navigate('combos')}/>
          <TweakButton label="Design Preview Studio" onClick={() => navigate('studio')}/>
          <TweakButton label="Cart" onClick={() => navigate('cart')}/>
          <TweakButton label="About" onClick={() => navigate('about')}/>
          <TweakButton label="Contact" onClick={() => navigate('contact')}/>
          <TweakButton label="Artwork Guidelines" onClick={() => navigate('artwork')}/>
          <TweakButton label="Blog" onClick={() => navigate('blog')}/>
        </TweakSection>
      </TweaksPanel>
    </>
  );
};

export default App;
