import { useEffect } from 'react';

export function usePageMeta({ title, description }) {
  useEffect(() => {
    const siteName = 'Luke Wolsko';
    document.title = title ? `${title} | ${siteName}` : `${siteName} — Filmmaker & Director | New York`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute('content', description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title ? `${title} | ${siteName}` : `${siteName} — Filmmaker & Director`);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) {
      ogDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
