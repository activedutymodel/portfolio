const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Records a click without slowing the visitor down.
// sendBeacon keeps sending even as the browser leaves the page.
export function track(link) {
  const data = new URLSearchParams({ link }); // form format, no CORS preflight
  navigator.sendBeacon?.(`${API_URL}/api/clicks/`, data);
}