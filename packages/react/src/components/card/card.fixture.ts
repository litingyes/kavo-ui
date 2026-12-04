/**
 * Deterministic card media: an inline 16:9 SVG so stories never depend on the
 * network or a transparent placeholder.
 */
const source = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><defs><linearGradient id="kavo-card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dbe3ff"/><stop offset="1" stop-color="#5b7cfa"/></linearGradient></defs><rect width="640" height="360" fill="url(#kavo-card)"/><circle cx="512" cy="84" r="140" fill="#ffffff" fill-opacity="0.18"/><circle cx="128" cy="300" r="180" fill="#1f2a5c" fill-opacity="0.12"/></svg>`;

export const cardMediaSrc = `data:image/svg+xml,${encodeURIComponent(source)}`;
