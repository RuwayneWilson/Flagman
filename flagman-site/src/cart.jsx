import React from 'react';
import { Icon, LifestyleMock } from './atoms.jsx';

// Cart + checkout summary
const CartPage = ({ navigate, cart, setCart, onWhatsApp }) => {
  if (!cart.length) {
    return (
      <main className="container-wide" style={{ padding: '80px 28px 120px', textAlign: 'center' }}>
        <span className="eyebrow">Your cart is empty</span>
        <h1 style={{ fontSize: 44, marginTop: 12 }}>Nothing here yet.</h1>
        <p style={{ color: 'var(--fg-graphite)', maxWidth: 480, margin: '12px auto 28px' }}>Browse products or this month's curated combos to get started.</p>
        <div style={{ display: 'inline-flex', gap: 10 }}>
          <button className="btn btn-primary" onClick={() => navigate('shop')}>Shop Products</button>
          <button className="btn btn-secondary" onClick={() => navigate('combos')}>View Monthly Combos</button>
        </div>
      </main>
    );
  }

  const removeItem = (idx) => setCart(cart.filter((_, i) => i !== idx));
  const updateQty = (idx, q) => setCart(cart.map((it, i) => i === idx ? { ...it, qty: Math.max(1, q) } : it));

  const parsePrice = (p) => {
    if (typeof p !== 'string') return 0;
    const n = parseFloat(p.replace(/[^\d.]/g, ''));
    return isNaN(n) ? 0 : n;
  };
  const subtotal = cart.reduce((s, it) => s + parsePrice(it.price) * (it.qty || 1), 0);
  const vat = subtotal * 0.15;
  const total = subtotal + vat;
  const fmt = (n) => 'R ' + n.toLocaleString('en-ZA', { maximumFractionDigits: 0 });

  return (
    <main className="container-wide">
      <div className="breadcrumbs" style={{ padding: '14px 0' }}><a onClick={() => navigate('home')}>Home</a> · Cart</div>
      <h1 style={{ fontSize: 44 }}>Your Cart</h1>
      <p style={{ color: 'var(--fg-graphite)', marginTop: 6, marginBottom: 24 }}>{cart.length} item{cart.length === 1 ? '' : 's'} · artwork can be uploaded at checkout or after order.</p>
      <div className="cart-grid">
        <div>
          {cart.map((item, idx) => (
            <div key={idx} className="cart-item">
              <div className="ph"><LifestyleMock src={item.img} kind="gazebo"/></div>
              <div>
                <h4>{item.name}</h4>
                <div className="opts">{item.size ? `Size: ${item.size}` : 'Standard size'} · Full colour print</div>
                <div style={{ marginTop: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div className="qty">
                    <button onClick={() => updateQty(idx, (item.qty || 1) - 1)}><Icon name="minus" size={14}/></button>
                    <span>{item.qty || 1}</span>
                    <button onClick={() => updateQty(idx, (item.qty || 1) + 1)}><Icon name="plus" size={14}/></button>
                  </div>
                  <button className="btn btn-ghost btn-sm" onClick={() => removeItem(idx)}><Icon name="trash" size={12}/> Remove</button>
                  <button className="btn btn-ghost btn-sm"><Icon name="upload" size={12}/> Upload artwork</button>
                </div>
              </div>
              <div className="price">{item.price}</div>
            </div>
          ))}
        </div>
        <div className="cart-side">
          <h3 style={{ fontSize: 22, marginBottom: 14 }}>Order summary</h3>
          <div className="cart-line"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
          <div className="cart-line"><span>VAT (15%)</span><span>{fmt(vat)}</span></div>
          <div className="cart-line"><span>Delivery</span><span>Calculated at checkout</span></div>
          <div className="cart-line total"><span>Total</span><span>{fmt(total)}</span></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 18 }}>
            <button className="btn btn-primary" style={{ justifyContent: 'center' }}>Proceed to Checkout</button>
            <button className="btn btn-secondary" style={{ justifyContent: 'center' }} onClick={() => onWhatsApp({ name: 'Cart enquiry' })}><Icon name="whatsapp" size={14}/> WhatsApp-Assisted Checkout</button>
            <button className="btn btn-ghost" style={{ justifyContent: 'center' }}>Request a Quote</button>
          </div>
          <div style={{ marginTop: 18, padding: 14, background: '#fff', borderRadius: 12, fontSize: 12.5, color: 'var(--fg-graphite)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}><Icon name="shield" size={14}/> <strong style={{ fontWeight: 500 }}>Secure checkout</strong></div>
            <p style={{ margin: 0 }}>PayFast · Yoco · EFT. Artwork is reviewed by our studio before production, we will not print until you approve.</p>
          </div>
          <div style={{ marginTop: 14, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="pill">PayFast</span><span className="pill">Yoco</span><span className="pill">EFT</span><span className="pill">Card</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export { CartPage };
