import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.jsx'
import ContactSocials from './components/ContactSocials.jsx'
import BiographyPage from './components/BiographyPage.jsx'
import PostersPage from './components/PostersPage.jsx'
import CommercialPage from './components/CommercialPage.jsx'
import NowShowingPage from './components/NowShowingPage.jsx'
import ExperimentsPage from './components/ExperimentsPage.jsx'
import { initAnalytics, captureVisitorRef, trackPageView } from './utils/analytics.js'

initAnalytics();

function AnalyticsBridge() {
  const location = useLocation();
  useEffect(() => {
    captureVisitorRef();
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);
  return null;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AnalyticsBridge />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/contact" element={<ContactSocials />} />
        <Route path="/biography" element={<BiographyPage />} />
        <Route path="/posters" element={<PostersPage />} />
        <Route path="/commercial" element={<CommercialPage />} />
        <Route path="/now-showing" element={<NowShowingPage />} />
        <Route path="/experiments" element={<ExperimentsPage />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  </StrictMode>,
)
