import React from 'react';
import { Icon, LifestyleMock } from './atoms.jsx';

// Design Preview Studio, interactive canvas
const STUDIO_PRODUCTS = [
  { id: 'gazebo', name: '3m Gazebo', sub: '3 x 3 m, from R 6,850', kind: 'gazebo', img: 'assets/gazebo-3m.png', canvasClass: 'canvas-product-gazebo' },
  { id: 'banner', name: 'Roll-up Banner', sub: 'Deluxe, from R 1,450', kind: 'banner', img: 'assets/rollup-deluxe.png', canvasClass: 'canvas-product-banner' },
  { id: 'flag', name: 'Feather Flag', sub: '3m, from R 1,290', kind: 'flag', img: 'assets/feather-3m.png', canvasClass: 'canvas-product-flag' },
  { id: 'umbrella', name: 'Branded Umbrella', sub: '8-sided, from R 2,650', kind: 'umbrella', img: 'assets/umbrella-8.png', canvasClass: 'canvas-product-umbrella' },
  { id: 'chair', name: 'Director Chair', sub: 'Folding, from R 1,790', kind: 'chair', img: 'assets/chair.png', canvasClass: 'canvas-product' },
  { id: 'media', name: 'Banner Wall', sub: 'Straight, from R 6,950', kind: 'media', img: 'assets/wall-straight.png', canvasClass: 'canvas-product-gazebo' },
];

const StudioPage = ({ navigate, onAddCart, onWhatsApp }) => {
  const [productId, setProductId] = React.useState('gazebo');
  const product = STUDIO_PRODUCTS.find(p => p.id === productId);
  const [logo, setLogo] = React.useState(null); // dataURL or null
  const [pos, setPos] = React.useState({ x: 50, y: 45 }); // % of canvas
  const [scale, setScale] = React.useState(28); // % of canvas size
  const [rotate, setRotate] = React.useState(0);
  const [opacity, setOpacity] = React.useState(100);
  const [selected, setSelected] = React.useState(true);
  const canvasRef = React.useRef(null);
  const dragRef = React.useRef(null);

  // file upload
  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setLogo(e.target.result);
    reader.readAsDataURL(file);
  };

  // drag logic
  const startDrag = (e) => {
    e.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    const pt = e.touches ? e.touches[0] : e;
    dragRef.current = { startX: pt.clientX, startY: pt.clientY, startPosX: pos.x, startPosY: pos.y, rect };
    setSelected(true);
    window.addEventListener('mousemove', onDrag);
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('touchmove', onDrag, { passive: false });
    window.addEventListener('touchend', endDrag);
  };
  const onDrag = (e) => {
    if (!dragRef.current) return;
    if (e.touches) e.preventDefault();
    const pt = e.touches ? e.touches[0] : e;
    const { startX, startY, startPosX, startPosY, rect } = dragRef.current;
    const dx = ((pt.clientX - startX) / rect.width) * 100;
    const dy = ((pt.clientY - startY) / rect.height) * 100;
    setPos({ x: Math.max(0, Math.min(100, startPosX + dx)), y: Math.max(0, Math.min(100, startPosY + dy)) });
  };
  const endDrag = () => {
    dragRef.current = null;
    window.removeEventListener('mousemove', onDrag);
    window.removeEventListener('mouseup', endDrag);
    window.removeEventListener('touchmove', onDrag);
    window.removeEventListener('touchend', endDrag);
  };

  const reset = () => { setPos({ x: 50, y: 45 }); setScale(28); setRotate(0); setOpacity(100); };

  // Drag-n-drop file upload
  const onDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handleFile(file);
  };

  return (
    <main className="studio-page">
      <div className="container-wide">
        <div className="breadcrumbs"><a onClick={() => navigate('home')}>Home</a> · Design Preview Studio</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', margin: '14px 0 28px', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span className="eyebrow">Free tool · No login required</span>
            <h1 style={{ fontSize: 42, marginTop: 8 }}>Design Preview Studio</h1>
            <p style={{ color: 'var(--fg-graphite)', marginTop: 8, maxWidth: 640 }}>Upload your logo. Drag it onto a Flagman product. See how your branding could look, then send the preview to our team with one click.</p>
          </div>
          <div className="pill pill-beige"><Icon name="spark" size={14}/> Visual preview only, final artwork is reviewed before production.</div>
        </div>

        <div className="studio-layout">
          {/* LEFT PANEL */}
          <aside className="studio-panel">
            <div>
              <h4 style={{ marginBottom: 12 }}>Choose product</h4>
              <div className="product-pick">
                {STUDIO_PRODUCTS.map(p => (
                  <button key={p.id} className={productId === p.id ? 'active' : ''} onClick={() => setProductId(p.id)}>
                    <div className="pp-ph"><LifestyleMock src={p.img} /></div>
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ marginBottom: 12 }}>Your artwork</h4>
              <label className="upload-zone" onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
                <Icon name="upload" size={22}/>
                <div style={{ fontSize: 13, fontWeight: 500 }}>Upload your logo</div>
                <div className="small">PNG, JPG or SVG · drag-and-drop</div>
                <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleFile(e.target.files[0])}/>
              </label>
              {logo && (
                <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 10, padding: 10, background: 'var(--bg-soft)', borderRadius: 10 }}>
                  <img src={logo} style={{ width: 32, height: 32, objectFit: 'contain' }}/>
                  <div style={{ flex: 1, fontSize: 12, color: 'var(--fg-graphite)' }}>logo.png</div>
                  <button className="icon-btn" style={{ width: 26, height: 26 }} onClick={() => setLogo(null)}><Icon name="trash" size={12}/></button>
                </div>
              )}
            </div>

            <div>
              <h4 style={{ marginBottom: 12 }}>Adjust</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="slider-row">
                  <div className="label"><span>Scale</span><span>{scale}%</span></div>
                  <input type="range" min="8" max="80" value={scale} onChange={(e) => setScale(+e.target.value)}/>
                </div>
                <div className="slider-row">
                  <div className="label"><span>Rotate</span><span>{rotate}°</span></div>
                  <input type="range" min="-180" max="180" value={rotate} onChange={(e) => setRotate(+e.target.value)}/>
                </div>
                <div className="slider-row">
                  <div className="label"><span>Opacity</span><span>{opacity}%</span></div>
                  <input type="range" min="20" max="100" value={opacity} onChange={(e) => setOpacity(+e.target.value)}/>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                <button className="btn btn-ghost btn-sm" onClick={reset} style={{ flex: 1, justifyContent: 'center' }}><Icon name="refresh" size={14}/> Reset</button>
                <button className="btn btn-ghost btn-sm" onClick={() => setRotate(0)} style={{ flex: 1, justifyContent: 'center' }}><Icon name="rotate" size={14}/> 0°</button>
              </div>
            </div>

            <div className="studio-note">
              <strong style={{ color: 'var(--fg-black)' }}>Note:</strong> Final print-ready artwork will be reviewed by our studio before production. This preview is for visual reference only.
            </div>
          </aside>

          {/* CANVAS */}
          <div className="studio-canvas-wrap" ref={canvasRef} onClick={(e) => { if (e.target === canvasRef.current || e.target.classList.contains('canvas-stage')) setSelected(false); }}>
            <div className="canvas-toolbar">
              <button title="Move"><Icon name="move" size={14}/></button>
              <button title="Layers"><Icon name="layers" size={14}/></button>
              <button title="Image"><Icon name="image" size={14}/></button>
              <span style={{ width: 1, background: 'var(--line)', margin: '0 2px' }}/>
              <button title="Reset" onClick={reset}><Icon name="refresh" size={14}/></button>
            </div>
            <div className="canvas-stage" style={{ position: 'relative', width: '78%', height: '78%' }}>
              <div className={`canvas-product ${product.canvasClass}`} style={{ position: 'relative', margin: '0 auto', top: '50%', transform: 'translateY(-50%)' }}>
                <LifestyleMock src={product.img} />
                <div
                  className={`draggable-logo ${selected ? 'selected' : ''}`}
                  style={{
                    left: `${pos.x}%`, top: `${pos.y}%`,
                    width: `${scale}%`, aspectRatio: '1',
                    transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
                    opacity: opacity / 100,
                  }}
                  onMouseDown={startDrag}
                  onTouchStart={startDrag}
                  onClick={(e) => { e.stopPropagation(); setSelected(true); }}
                >
                  {logo ? <img src={logo} style={{ objectFit: 'contain' }} alt="logo"/> : <div className="logo-placeholder">LOGO</div>}
                </div>
              </div>
            </div>
            <div style={{ position: 'absolute', bottom: 16, right: 16, display: 'flex', gap: 6, alignItems: 'center', padding: '6px 12px', background: '#fff', borderRadius: 999, border: '1px solid var(--line)', fontSize: 11.5, color: 'var(--fg-mute)' }}>
              <Icon name="move" size={12}/> Drag the logo to position
            </div>
          </div>

          {/* RIGHT PANEL */}
          <aside className="studio-panel">
            <div>
              <h4 style={{ marginBottom: 12 }}>Selection</h4>
              <div style={{ background: 'var(--bg-soft)', borderRadius: 14, padding: 14 }}>
                <div className="ph" style={{ aspectRatio: '4/3', borderRadius: 8, marginBottom: 12 }}>
                  <LifestyleMock src={product.img} />
                </div>
                <div style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 14 }}>{product.name}</div>
                <div style={{ fontSize: 12, color: 'var(--fg-mute)', marginTop: 2 }}>{product.sub}</div>
              </div>
            </div>

            <div>
              <h4 style={{ marginBottom: 12 }}>Summary</h4>
              <div className="studio-summary">
                <div className="summary-row"><span>Product</span><span>{product.name}</span></div>
                <div className="summary-row"><span>Artwork</span><span>{logo ? 'Uploaded' : 'Not yet'}</span></div>
                <div className="summary-row"><span>Position</span><span>{Math.round(pos.x)}, {Math.round(pos.y)}</span></div>
                <div className="summary-row"><span>Scale</span><span>{scale}%</span></div>
                <div className="summary-row"><span>Rotation</span><span>{rotate}°</span></div>
              </div>
            </div>

            <div>
              <h4 style={{ marginBottom: 8 }}>File requirements</h4>
              <p style={{ fontSize: 12, color: 'var(--fg-graphite)', margin: 0 }}>Vector preferred (PDF, AI, EPS, SVG). Raster at 300 dpi minimum at output size. Final artwork is reviewed before production.</p>
            </div>

            <div className="studio-actions">
              <button className="btn btn-primary"><Icon name="save" size={14}/> Save Preview</button>
              <button className="btn btn-secondary" onClick={() => onAddCart({ id: product.id, name: product.name, price: product.sub })}><Icon name="cart" size={14}/> Add to Cart</button>
              <button className="btn btn-wa"><Icon name="whatsapp" size={14}/> Send via WhatsApp</button>
              <button className="btn btn-ghost">Request Quote</button>
            </div>
          </aside>
        </div>

        {/* Below tabs */}
        <section className="section">
          <div className="section-head">
            <div>
              <span className="eyebrow">How the studio works</span>
              <h2 style={{ marginTop: 8 }}>Built like a real customizer, not a guess.</h2>
            </div>
          </div>
          <div className="strip" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {[
              { i: 'image', t: 'Pick a Flagman product', d: 'Gazebos, banners, flags, umbrellas, chairs, table cloths.' },
              { i: 'upload', t: 'Drop in your logo', d: 'PNG, JPG, SVG. We accept production files later.' },
              { i: 'sliders', t: 'Adjust scale, rotation & position', d: 'Visualise how your branding could look in real life.' },
              { i: 'whatsapp', t: 'Send to our team', d: 'WhatsApp the preview, request a quote, or add to cart.' },
            ].map((s, i) => (
              <div key={i} className="card" style={{ padding: 22, border: '1px solid var(--line)' }}>
                <div style={{ width: 40, height: 40, background: 'var(--bg-soft)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}><Icon name={s.i} size={18}/></div>
                <h4 style={{ fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 500 }}>{s.t}</h4>
                <p style={{ fontSize: 13, color: 'var(--fg-mute)', marginTop: 6 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export { StudioPage };
