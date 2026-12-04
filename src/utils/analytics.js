import { track as vercelTrack } from '@vercel/analytics';

const REF_STORAGE_KEY = 'lw_visitor_ref';

export function captureVisitorRef() {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref') || params.get('utm_source');
    if (ref) {
      const clean = ref.trim().slice(0, 64);
      sessionStorage.setItem(REF_STORAGE_KEY, clean);
      vercelTrack('ref_visit', { ref: clean, path: window.location.pathname });
      return clean;
    }
    return sessionStorage.getItem(REF_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function getVisitorRef() {
  if (typeof window === 'undefined') return null;
  try {
    return sessionStorage.getItem(REF_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function trackEvent(name, props = {}) {
  try {
    const ref = getVisitorRef();
    const payload = ref ? { ...props, ref } : props;
    vercelTrack(name, payload);
  } catch {
    // Analytics should never block UI interactions
  }
}
