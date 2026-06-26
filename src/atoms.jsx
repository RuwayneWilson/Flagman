// Shared atoms: product imagery + cards.
const { Icon } = window;

// Map a generic "kind" to a representative real product image.
const KIND_IMG = {
  gazebo: 'assets/gazebo-3m.png',
  flag: 'assets/feather-3m.png',
  banner: 'assets/rollup-deluxe.png',
  umbrella: 'assets/umbrella-8.png',
  chair: 'assets/chair.png',
  media: 'assets/wall-straight.png',
};

// Placeholder image (kept for any non-product slots).
const Placeholder = ({ label, tone = 'gray', className = '', style = {}, children }) => {
  const cls = tone === 'beige' ? 'ph ph-beige' : tone === 'dark' ? 'ph ph-dark' : 'ph';
  return (
    <div className={`${cls} ${className}`} style={style}>
      {label && <span className="ph-label">{label}</span>}
      {children}
    </div>
  );
};

// Real product image on a clean studio background.
// Accepts either an explicit `src` or a `kind` that maps to a representative image.
// Resolves through window.__resources so the standalone (inlined) build works offline.
const resolveAsset = (p) => (window.__resources && window.__resources[p]) || p;
const LifestyleMock = ({ kind = 'gazebo', src, label, contain = true, style = {} }) => {
  const image = resolveAsset(src || KIND_IMG[kind] || KIND_IMG.gazebo);
  return (
    <div style={{
      position: 'relative', width: '100%', height: '100%',
      background: '#ffffff', borderRadius: 'inherit', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center', ...style
    }}>
      <img
        src={image}
        alt={label || 'Flagman product'}
        loading="lazy"
        style={{ width: '100%', height: '100%', objectFit: contain ? 'contain' : 'cover', padding: contain ? '6%' : 0 }}
      />
      {label && (
        <div style={{ position: 'absolute', top: 12, left: 12, padding: '4px 8px', background: 'rgba(255,255,255,0.85)', borderRadius: 6, fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.08em', color: '#666' }}>{label}</div>
      )}
    </div>
  );
};

// Product card
const ProductCard = ({ product, onOpen, onAddCart, onWhatsApp }) => {
  return (
    <div className="product-card" onClick={() => onOpen && onOpen(product)}>
      <div className="ph-wrap">
        <LifestyleMock src={product.img} label={null} />
        {product.ribbon && <span className={`ribbon ${product.ribbon === 'New' ? 'dark' : ''}`}>{product.ribbon}</span>}
        <div className="quick">
          <button className="icon-btn" title="Quick view" onClick={(e) => { e.stopPropagation(); onOpen && onOpen(product); }}><Icon name="eye" size={14}/></button>
          <button className="icon-btn" title="Wishlist" onClick={(e) => e.stopPropagation()}><Icon name="heart" size={14}/></button>
          <button className="icon-btn" title="WhatsApp" onClick={(e) => { e.stopPropagation(); onWhatsApp && onWhatsApp(product); }}><Icon name="whatsapp" size={14}/></button>
        </div>
      </div>
      <div className="meta">
        <h4>{product.name}</h4>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="price">{product.from ? <span style={{ color: 'var(--fg-mute)', fontSize: 11, marginRight: 4 }}>from</span> : null}{product.price}</div>
          <div className="rating"><Icon name="star" size={12} stroke={0} /> {product.rating} <span style={{ color: 'var(--silver)' }}>({product.reviews})</span></div>
        </div>
      </div>
      <div className="actions">
        <button className="btn btn-secondary" onClick={(e) => { e.stopPropagation(); onAddCart && onAddCart(product); }}>Add to Cart</button>
        <button className="btn btn-ghost" onClick={(e) => { e.stopPropagation(); onWhatsApp && onWhatsApp(product); }} title="WhatsApp"><Icon name="whatsapp" size={14}/></button>
      </div>
    </div>
  );
};

window.Placeholder = Placeholder;
window.LifestyleMock = LifestyleMock;
window.ProductCard = ProductCard;
