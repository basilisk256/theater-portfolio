import { track as vercelTrack } from '@vercel/analytics';
import posthog from 'posthog-js';

const REF_STORAGE_KEY = 'lw_visitor_ref';
let posthogReady = false;

export function initAnalytics() {
  if (typeof window === 'undefined' || posthogReady) return;
  const key = import.meta.env.VITE_POSTHOG_KEY;
  if (!key) return;

  try {
    posthog.init(key, {
      api_host: import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com',
      person_profiles: 'identified_only',
      capture_pageview: false, // Handled manually on React Router route changes
      capture_pageleave: true,
      autocapture: true,
      enable_heatmaps: true,
      session_recording: {
        maskAllInputs: true,
      },
    });
    posthogReady = true;
  } catch {
    // Analytics must never block the site
  }
}

export function captureVisitorRef() {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref') || params.get('utm_source');
    if (ref) {
      const clean = ref.trim().slice(0, 64);
      sessionStorage.setItem(REF_STORAGE_KEY, clean);
      vercelTrack('ref_visit', { ref: clean, path: window.location.pathname });
      if (posthogReady) {
        posthog.register({ visitor_ref: clean });
        posthog.capture('ref_visit', { ref: clean, path: window.location.pathname });
      }
      return clean;
    }
    const existing = sessionStorage.getItem(REF_STORAGE_KEY);
    if (existing && posthogReady) {
      posthog.register({ visitor_ref: existing });
    }
    return existing;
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

export function trackPageView(path) {
  try {
    if (posthogReady) {
      const ref = getVisitorRef();
      posthog.capture('$pageview', {
        $current_url: window.location.href,
        path,
        ...(ref ? { ref } : {}),
      });
    }
  } catch {
    // Non-blocking
  }
}

export function trackEvent(name, props = {}) {
  try {
    const ref = getVisitorRef();
    const payload = ref ? { ...props, ref } : props;
    vercelTrack(name, payload);
    if (posthogReady) {
      posthog.capture(name, payload);
    }
  } catch {
    // Analytics should never block UI interactions
  }
}
