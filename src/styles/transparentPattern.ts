/**
 * Checkerboard behind semi-transparent colors (alpha slider, gradient rail).
 * Inline SVG instead of the Fluent CDN image, so it works offline and with a strict Content-Security-Policy.
 */
export const TRANSPARENT_PATTERN_URL =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Crect width='8' height='8' fill='%23fff'/%3E%3Cpath d='M0 0h4v4H0zM4 4h4v4H4z' fill='%23ccc'/%3E%3C/svg%3E";
