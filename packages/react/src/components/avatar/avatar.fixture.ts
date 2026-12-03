/**
 * Deterministic avatar art: a 64x64 inline SVG so stories and browser tests
 * never depend on the network or a transparent placeholder pixel.
 */
const source = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs><linearGradient id="kavo-avatar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b7cfa"/><stop offset="1" stop-color="#2f3e8f"/></linearGradient></defs><rect width="64" height="64" fill="url(#kavo-avatar)"/><text x="32" y="41" font-family="system-ui, sans-serif" font-size="24" font-weight="600" fill="#ffffff" text-anchor="middle">AL</text></svg>`;

export const avatarImageSrc = `data:image/svg+xml,${encodeURIComponent(source)}`;
