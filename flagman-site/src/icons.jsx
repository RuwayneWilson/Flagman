import React from 'react';

// Inline SVG icons, thin strokes, premium minimal.
const Icon = ({ name, size = 18, className = '', stroke = 1.5 }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"/></>,
    cart: <><path d="M3 4h2l2.5 12.5a2 2 0 0 0 2 1.5h8a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></>,
    heart: <><path d="M12 20.5s-7-4.5-9-9.5C1.5 7 4.5 4 8 4c2 0 3.5 1 4 2 .5-1 2-2 4-2 3.5 0 6.5 3 5 7-2 5-9 9.5-9 9.5z"/></>,
    whatsapp: <><path d="M4 20l1.5-4.5A8 8 0 1 1 8.5 18.5L4 20z"/><path d="M9 10c.5 2 2 3.5 4 4l1-1.5 2.5 1.5c0 1.5-1.5 2-2.5 1.5C12 15 9 12 9 10z" strokeLinejoin="round"/></>,
    chev: <path d="m6 9 6 6 6-6"/>,
    chevr: <path d="m9 6 6 6-6 6"/>,
    arrowr: <><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></>,
    arrowup: <><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></>,
    plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    close: <><path d="m6 6 12 12"/><path d="m18 6-12 12"/></>,
    check: <path d="m5 12 5 5L20 7"/>,
    star: <path d="m12 3 2.6 5.6L20 9.3l-4 4 1 5.7-5-2.8-5 2.8 1-5.7-4-4 5.4-.7L12 3z"/>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>,
    upload: <><path d="M12 3v13"/><path d="m7 8 5-5 5 5"/><path d="M5 21h14"/></>,
    download: <><path d="M12 4v13"/><path d="m17 12-5 5-5-5"/><path d="M5 21h14"/></>,
    truck: <><rect x="2" y="7" width="12" height="9" rx="1"/><path d="M14 10h5l3 3v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></>,
    shield: <><path d="M12 3 4 6v6c0 5 4 8.5 8 9 4-.5 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/></>,
    spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l3 3M15.4 15.4l3 3M5.6 18.4l3-3M15.4 8.6l3-3"/></>,
    palette: <><circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="7" r="1" fill="currentColor"/><circle cx="16" cy="10" r="1" fill="currentColor"/><path d="M12 21a3 3 0 0 1 0-6h2a2 2 0 0 0 2-2"/></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></>,
    layers: <><path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="m3 13 9 5 9-5"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    flag: <><path d="M4 21V4"/><path d="M4 4h13l-3 4 3 4H4"/></>,
    umbrella: <><path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z"/><path d="M12 12v7a3 3 0 0 1-3 3"/></>,
    tent: <><path d="M12 3 2 21h20L12 3z"/><path d="M12 3v18"/><path d="m7 21 5-8 5 8"/></>,
    chair: <><path d="M6 11V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v5"/><path d="M4 11h16v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3z"/><path d="M7 16v5M17 16v5"/></>,
    banner: <><rect x="3" y="6" width="18" height="10" rx="1"/><path d="M3 21V6M21 21V6"/></>,
    bundle: <><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="m3 12 9 4 9-4"/><path d="m3 17 9 4 9-4"/></>,
    chat: <><path d="M21 12a8 8 0 1 1-3.3-6.5L21 4l-1 4.5A8 8 0 0 1 21 12z"/></>,
    sliders: <><path d="M4 7h10M18 7h2M4 12h2M10 12h10M4 17h14M20 17h0"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="12" r="2"/></>,
    refresh: <><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 4v4h-4"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 20v-4h4"/></>,
    rotate: <><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></>,
    trash: <><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></>,
    move: <><path d="M5 9 2 12l3 3M19 9l3 3-3 3M9 5l3-3 3 3M9 19l3 3 3-3M2 12h20M12 2v20"/></>,
    save: <><path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4"/></>,
    menu: <><path d="M3 6h18M3 12h18M3 18h18"/></>,
    location: <><path d="M12 22s8-7 8-13a8 8 0 0 0-16 0c0 6 8 13 8 13z"/><circle cx="12" cy="9" r="3"/></>,
    package: <><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v9"/></>,
    award: <><circle cx="12" cy="9" r="6"/><path d="m9 14-2 7 5-3 5 3-2-7"/></>,
    file: <><path d="M14 3H6v18h12V7l-4-4z"/><path d="M14 3v4h4"/></>,
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`icn ${className}`} style={{ strokeWidth: stroke, stroke: 'currentColor', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }}>
      {paths[name] || <circle cx="12" cy="12" r="9"/>}
    </svg>
  );
};

export { Icon };
