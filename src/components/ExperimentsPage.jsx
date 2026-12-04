import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackEvent } from '../utils/analytics';

// Frame image aspect ratio: 3584 x 1756
const ASPECT = 3584 / 1756;

const TABS = [
  { id: 'FACT MACHINE', label: 'FACT MACHINE' },
  { id: 'ANIMATION', label: 'ANIMATION' },
  { id: 'WEB', label: 'WEB & TOOLS' },
];

const factMachineSelects = [
  {
    id: 'fnn-seven-deadly-sins',
    title: 'FNN — SEVEN DEADLY SINS',
    subtitle: 'LIVE BROADCAST • DEC 2026',
    thumbImage: '/factmachine/thumb-fnn-sins.webp',
    src: '/factmachine/fnn-seven-deadly-sins.mp4',
    externalUrl: 'https://x.com/factmachine',
    externalLabel: 'More Broadcasts on @factmachine ↗',
    about: `Fact Machine News Network (FNN) is our live broadcast show built around real-time opinion markets — combining multi-camera studio direction, live trading charts, audience chat, and custom OBS broadcast graphics.\n\nThis excerpt is from the Seven Deadly Sins episode (Dec 2026), featuring live market swings, dynamic camera switching, and custom real-time overlays synced directly to the Fact Machine market engine.\n\nBeyond directing and co-hosting on-air, I built much of the live broadcast pipeline and custom OBS tooling that drives camera transitions, overlays, and post-show clipping.`,
  },
  {
    id: 'lawrence-doc',
    title: 'LAWRENCE DOC',
    subtitle: 'CHARACTER SPOT • VFX',
    thumbImage: '/factmachine/thumb-lawrence-doc.webp',
    src: '/factmachine/lawrence-doc.mp4',
    about: `Documentary-style character spot for Fact Machine featuring Lawrence, finished with custom VFX, editorial pacing, and sound design.\n\nPart of our ongoing character-driven commercial universe built to give an opinion market genuine comedic voice and world-building instead of generic fintech marketing.`,
  },
  {
    id: 'lawrence-beach',
    title: 'LAWRENCE BEACH',
    subtitle: 'COMMERCIAL SPOT • 30s',
    thumbImage: '/factmachine/thumb-lawrence-beach.webp',
    src: '/factmachine/lawrence-beach.mp4',
    about: `30-second character commercial for Fact Machine starring Lawrence on the beach — built for fast social hooks, punchy visual comedy, and clean brand payoff.`,
  },
  {
    id: 'lie-awake',
    title: 'LIE AWAKE',
    subtitle: 'COMMERCIAL SPOT',
    thumbImage: '/factmachine/thumb-lie-awake.webp',
    src: '/factmachine/lie-awake.mp4',
    about: `Late-night commercial spot for Fact Machine blending stylized AI/generative visuals, tight montage pacing, and custom sound design around the obsessive urge to put money behind your opinions.`,
  },
  {
    id: 'fm-commercials',
    title: 'COMMERCIALS & PSAs',
    subtitle: '4 SELECTS • MOTION & VHS',
    thumbImage: '/factmachine/thumb-monolith.webp',
    videos: [
      { src: '/factmachine/monolith.mp4', thumb: '/factmachine/thumb-monolith.webp', title: 'MONOLITH (4:3)' },
      { src: '/factmachine/clans-psa.mp4', thumb: '/factmachine/thumb-clans.webp', title: 'CLANS PSA' },
      { src: '/factmachine/coinflow.mp4', thumb: '/factmachine/thumb-coinflow.webp', title: 'COINFLOW DEPOSITS' },
      { src: '/factmachine/referrals-telemarketer.mp4', thumb: '/factmachine/thumb-referrals.webp', title: 'REFERRALS TELEMARKETER' },
    ],
    about: `Selected commercial spots and satirical PSAs created for Fact Machine using Remotion (code-driven motion graphics), custom live-action/AI hybrids, vintage VHS/CRT processing, and Blender.\n\nEach spot turns a product feature — Clans, deposits, referral fee-sharing, and opinion trading — into a self-contained short comedy piece rather than a standard product walkthrough.`,
  },
  {
    id: 'fm-3d-reels',
    title: '3D & WHAT-IF REELS',
    subtitle: '4 SELECTS • BLENDER & 3D',
    thumbImage: '/factmachine/thumb-data-centers.webp',
    videos: [
      { src: '/factmachine/reel-data-centers.mp4', thumb: '/factmachine/thumb-data-centers.webp', title: 'DATA CENTERS' },
      { src: '/factmachine/reel-climate.mp4', thumb: '/factmachine/thumb-climate.webp', title: 'STOP CLIMATE CHANGE' },
      { src: '/factmachine/reel-jensen-spy.mp4', thumb: '/factmachine/thumb-jensen-spy.webp', title: 'JENSEN SPY' },
      { src: '/factmachine/reel-tired-winning.mp4', thumb: '/factmachine/thumb-tired-winning.webp', title: 'TIRED OF WINNING' },
    ],
    about: `Fast-turnaround 3D explainer reels created for Fact Machine's social channels — parodying viral 3D explainer cinema with custom Blender scenes, Remotion compositing, original deadpan VO, and tight 30–60 second comedic arcs tied to live markets.`,
  },
];

const animationProjects = [
  {
    id: 'caveh',
    title: 'CAVEH ZAHEDI',
    subtitle: '7 CLIPS • HAND-DRAWN ANIMATION',
    about: `Frame-by-frame animation in Photoshop for Caveh Zahedi's documentary *How to Make a Film About an Iranian Film Producer I'd Never Even Met*.\n\nEach frame was drawn by hand which made it pretty time intensive. I'd finish a clip and send it over, Caveh would send back notes, and we'd go from there.\n\nCaveh's style is very hand-drawn and scrappy and kind of off-the-cuff, so I wanted to match that energy rather than make something slick. I used Generative Fill to create a different watercolor texture on every single frame so it always looks slightly different, like it was physically painted.\n\nHe was careful about the details. He connected me with a producer named Moudy who had photos of the actual apartment in Tehran we were animating. On the running shot he caught that a sign in the background was in Arabic and not Farsi. That kind of thing mattered to him.`,
    thumb: '/caveh/american-producer.mp4',
    logo: '/caveh-logo.png',
    logoSize: 'w-[48%]',
    videos: [
      { src: '/caveh/american-producer.mp4', title: 'AMERICAN PRODUCER' },
      { src: '/caveh/bahmankiarostami.mp4', title: 'BAHMAN KIAROSTAMI' },
      { src: '/caveh/marjaneh-animation.mp4', title: 'MARJANEH' },
      { src: '/caveh/moudydrink.mp4', title: 'MOUDY DRINK' },
      { src: '/caveh/peephole-final.mp4', title: 'PEEPHOLE' },
      { src: '/caveh/running-shot.mp4', title: 'RUNNING SHOT' },
      { src: '/caveh/doorbell.mp4', title: 'DOORBELL' },
    ],
  },
];

const webProjects = [
  {
    id: 'portfolio',
    title: 'THIS SITE',
    subtitle: 'REACT • THEATER PORTFOLIO',
    thumbImage: '/thumb-lukewolsko.webp',
    logoText: 'lukewolsko.com',
    logoFont: 'CCDutchCourageDark',
    logoFontSize: '1.45rem',
    logoFontWeight: 'normal',
    about: `Most portfolio sites are pretty sleek and simple. I like that look, but I wanted something more maximalist that actually felt like me.\n\nThe whole thing is organized like a real theater. The background is the Tower Theater in LA, which David Lynch has used for his films. Navigation is built directly into the theater's wall signs, marquee, poster gallery, and LA night-skyline signpost.\n\nBuilt in React, Tailwind, and Framer Motion, with custom aspect-ratio-locked layouts for both desktop and mobile web. Deployed on Vercel.`,
  },
  {
    id: 'cygnetweb',
    title: 'CYGNET GIN',
    subtitle: 'SHOPIFY • BRAND REDESIGN',
    thumbImage: '/thumb-cygnet.webp',
    logoText: 'cygnet-distillery.com',
    logoFont: 'Montserrat',
    logoFontWeight: 200,
    logoFontSize: '1.4rem',
    thumbOverlay: 'bg-black/55',
    about: `Cygnet's site runs on Shopify, where I redesigned the front-end in custom CSS and JavaScript to feel sleek and editorial rather than like a generic storefront.\n\nIntegrated multi-country shopping via LiquidCommerce (dynamically swapping US cart flows and international retailer links based on country selection), designed an editorial serves/recipes section, and automated article publishing via Zapier.`,
  },
  {
    id: 'tools',
    title: 'BROADCAST & FILM TOOLS',
    subtitle: 'OBS PLUGINS • AUTOMATION • APPS',
    terminalCard: true,
    about: `Custom filmmaker and broadcast software built alongside my directing work:\n\n• OBS Studio Plugins (Open Source): camera controls, conditional render delay, studio-mode monitoring, and scene mute utilities built for FNN's live broadcasts.\n• Stream & Ad Pipelines: automated multi-angle broadcast clipping tools, Remotion programmatic ad rigs, and social auto-posting pipelines for Fact Machine.\n• Filmmaking Utilities: Nikon D7000 stop-motion capture desktop app, scriptwriting tools, and festival/awards trackers.`,
  },
];

function MarqueeCard({ item, index, onOpen, isLarge = false }) {
  return (
    <motion.button
      type="button"
      className="cursor-pointer group h-full w-full text-left relative overflow-hidden bg-[#0a0806] border border-[#c4a882]/25 hover:border-[#c4a882]/80 transition-colors focus-visible:outline-2 focus-visible:outline-[#c4a882]"
      initial={{ opacity: 0.9, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.025 }}
      onClick={() => onOpen(item)}
    >
      {/* Visual background */}
      {item.thumbImage ? (
        <img
          src={item.thumbImage}
          alt={item.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : item.thumb ? (
        <video
          src={item.thumb}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          preload="metadata"
          muted
          playsInline
        />
      ) : item.terminalCard ? (
        <div
          className="absolute inset-0 flex flex-col justify-between p-5 font-mono text-[11px] text-[#c4a882]/45 select-none"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(196,168,130,0.16) 0%, rgba(16,13,10,0.96) 65%)',
          }}
        >
          <div className="space-y-1 opacity-70">
            <div>$ obs-camera-controls --live</div>
            <div>$ obs-conditional-render-delay</div>
            <div>$ d7000-stopmotion --capture</div>
            <div>$ factmachine-x-poster --watch</div>
          </div>
          <div className="h-px w-full bg-gradient-to-r from-[#c4a882]/40 via-[#c4a882]/10 to-transparent" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-[#12100e]" />
      )}

      {/* Cinema vignette gradient */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          item.thumbOverlay || ''
        }`}
        style={{
          background:
            'linear-gradient(180deg, rgba(8,6,4,0.22) 0%, rgba(8,6,4,0.15) 45%, rgba(8,6,4,0.88) 100%)',
        }}
      />

      {/* Warm projector spotlight on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 45%, rgba(255, 236, 195, 0.16) 0%, transparent 70%)',
          boxShadow: 'inset 0 0 28px rgba(196, 168, 130, 0.25)',
        }}
      />

      {/* Optional centered logo / stylized wordmark */}
      {item.logo && (
        <img
          src={item.logo}
          alt=""
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
            item.logoSize || 'w-[36%]'
          } object-contain pointer-events-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]`}
        />
      )}
      {item.logoText && (
        <span
          className="absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-white tracking-widest whitespace-nowrap drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
          style={{
            fontFamily: item.logoFont || 'NeueHelvetica',
            fontSize: item.logoFontSize || '1.5rem',
            fontWeight: item.logoFontWeight || 'bold',
          }}
        >
          {item.logoText}
        </span>
      )}

      {/* Bottom cinema title bar */}
      <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 flex items-end justify-between gap-2 z-10">
        <div className="min-w-0">
          {item.subtitle && (
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#e6cca0] mb-0.5 truncate drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">
              {item.subtitle}
            </p>
          )}
          <h3
            className={`${isLarge ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'} tracking-[0.12em] text-[#fff3dd] leading-none truncate drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]`}
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {item.title}
          </h3>
        </div>
        <span
          className="flex-shrink-0 px-2 py-0.5 rounded-sm text-[10px] tracking-[0.18em] uppercase text-[#f5e6cc] border border-[#c4a882]/45 bg-black/70 opacity-85 group-hover:opacity-100 group-hover:border-[#c4a882] transition-all"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          {item.videos ? 'Selects ▶' : item.src || item.youtubeId ? 'Watch ▶' : 'Read →'}
        </span>
      </div>
    </motion.button>
  );
}

function ItemModal({ item, onClose }) {
  const isVideo = !!(item.youtubeId || item.src || item.videos);
  const [tab, setTab] = useState(isVideo ? 'WATCH' : 'ABOUT');
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (activeVideo) setActiveVideo(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeVideo, onClose]);

  const handleOpenClip = (clip) => {
    trackEvent('experiment_clip_play', { project: item.title, clip: clip.title });
    setActiveVideo(clip);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      style={{ background: 'rgba(0, 0, 0, 0.9)' }}
    >
      <motion.div
        className="relative w-full max-w-4xl flex flex-col overflow-hidden"
        style={{
          maxHeight: '88dvh',
          background: 'linear-gradient(145deg, rgba(38, 32, 28, 0.99) 0%, rgba(18, 15, 13, 0.99) 100%)',
          border: '2px solid #5c4b3a',
          borderRadius: '8px',
          boxShadow: '0 0 60px rgba(0,0,0,0.85)',
        }}
        initial={{ scale: 0.93, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.93, opacity: 0 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex-shrink-0 px-5 md:px-8 pt-6 pb-2 border-b border-[#c4a882]/15">
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white text-2xl cursor-pointer"
          >
            ×
          </button>

          {item.subtitle && (
            <p className="text-center text-[11px] tracking-[0.25em] uppercase text-[#c4a882]/70 mb-1">
              {item.subtitle}
            </p>
          )}
          <h2
            className="text-center text-2xl md:text-3xl tracking-[0.16em]"
            style={{ fontFamily: "'Bebas Neue', sans-serif", color: '#f0dec0' }}
          >
            {item.title}
          </h2>

          {isVideo && (
            <div className="flex justify-center gap-8 mt-2">
              {['WATCH', 'ABOUT'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className="relative px-4 py-2 tracking-[0.25em] cursor-pointer"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '0.98rem',
                    color: tab === t ? '#f0dec0' : 'rgba(196, 168, 130, 0.42)',
                    background: 'none',
                    border: 'none',
                  }}
                >
                  {t}
                  {tab === t && (
                    <motion.div
                      layoutId="modal-tab-line"
                      className="absolute bottom-0 left-[12%] right-[12%] h-[2px]"
                      style={{ background: 'linear-gradient(90deg, transparent, #c4a882, transparent)' }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-5 md:px-8 py-5">
          {tab === 'WATCH' && isVideo ? (
            item.videos ? (
              activeVideo ? (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(null)}
                      className="cursor-pointer px-3 py-1 rounded-sm border border-[#c4a882]/40 text-xs tracking-[0.2em] uppercase text-[#e6d3b3] hover:border-[#c4a882]"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      ← All Selects
                    </button>
                    <span
                      className="text-sm tracking-[0.16em] text-[#c4a882]"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {activeVideo.title}
                    </span>
                  </div>
                  <div className="aspect-video bg-black rounded-sm overflow-hidden border border-[#c4a882]/20">
                    <video
                      src={activeVideo.src}
                      className="w-full h-full object-contain"
                      controls
                      autoPlay
                      playsInline
                    />
                  </div>
                </div>
              ) : (
                <div
                  className={`grid gap-3 ${
                    item.videos.length <= 4 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'
                  }`}
                >
                  {item.videos.map((v) => (
                    <button
                      key={v.src}
                      type="button"
                      className="cursor-pointer group relative aspect-video overflow-hidden bg-black rounded-sm border border-[#c4a882]/25 hover:border-[#c4a882] transition-colors text-left"
                      onClick={() => handleOpenClip(v)}
                    >
                      {v.thumb ? (
                        <img
                          src={v.thumb}
                          alt={v.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <video
                          src={v.src}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          preload="metadata"
                          muted
                          playsInline
                        />
                      )}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.85) 100%)',
                        }}
                      />
                      <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2">
                        <span
                          className="text-sm md:text-base tracking-[0.14em] text-[#f5e6cc] truncate"
                          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                        >
                          {v.title}
                        </span>
                        <span className="text-xs text-[#c4a882] flex-shrink-0">▶</span>
                      </div>
                    </button>
                  ))}
                </div>
              )
            ) : (
              <div>
                <div className="aspect-video bg-black rounded-sm overflow-hidden border border-[#c4a882]/20">
                  {item.youtubeId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=1`}
                      title={item.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video
                      src={item.src}
                      className="w-full h-full object-contain"
                      controls
                      autoPlay
                      playsInline
                    />
                  )}
                </div>

                {item.externalUrl && (
                  <div className="mt-3 flex justify-end">
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs tracking-[0.2em] uppercase text-[#c4a882] hover:text-white transition-colors"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {item.externalLabel || 'View More ↗'}
                    </a>
                  </div>
                )}
              </div>
            )
          ) : (
            <div className="text-sm leading-relaxed max-w-2xl mx-auto" style={{ color: 'rgba(224, 206, 178, 0.88)' }}>
              {(item.about || 'Coming soon.').split('\n\n').map((para, i) => (
                <p key={i} className="mb-4 whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ExperimentsPage() {
  usePageMeta({
    title: 'Experiments & Fact Machine',
    description:
      'Selected work by Luke Wolsko: Fact Machine broadcasts, commercials, 3D reels, hand-drawn animation, and web/tooling builds.',
  });

  const [activeTab, setActiveTab] = useState('FACT MACHINE');
  const [selectedItem, setSelectedItem] = useState(null);
  const isMobile = useIsMobile();

  const handleOpenItem = (item) => {
    trackEvent('experiment_open', {
      tab: activeTab,
      title: item.title,
      device: isMobile ? 'mobile' : 'desktop',
    });
    setSelectedItem(item);
  };

  const currentItems =
    activeTab === 'FACT MACHINE'
      ? factMachineSelects
      : activeTab === 'ANIMATION'
      ? animationProjects
      : webProjects;

  if (isMobile) {
    return (
      <div className="min-h-[100dvh] bg-[#070605] text-white flex flex-col">
        {/* Gold Art Deco marquee mobile header */}
        <div
          className="sticky top-0 z-30 bg-[#080604]/95 backdrop-blur border-b-2 border-[#a8864b]/70"
          style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}
        >
          <div className="px-4 pb-2 flex items-center justify-between">
            <Link
              to="/"
              className="px-2.5 py-1 rounded-sm border border-[#c4a882]/35 text-xs tracking-[0.2em] uppercase text-[#c4a882]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              ← Theater
            </Link>
            <h1
              className="tracking-[0.28em] uppercase text-2xl"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                color: '#f0cf85',
                textShadow: '0 0 12px rgba(212, 162, 76, 0.45)',
              }}
            >
              Experiments
            </h1>
            <div className="w-[74px]" />
          </div>

          {/* Crisp mobile tab bar */}
          <div className="flex border-t border-[#c4a882]/25">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className="flex-1 py-2.5 tracking-[0.16em] uppercase transition-colors cursor-pointer"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '0.95rem',
                    color: isActive ? '#f5dca0' : 'rgba(196, 168, 130, 0.45)',
                    borderBottom: isActive ? '2px solid #d4a853' : '2px solid transparent',
                    backgroundColor: isActive ? 'rgba(196, 168, 130, 0.09)' : 'transparent',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile cards */}
        <div className="flex-1 p-3 pb-12 space-y-3">
          {currentItems.map((item, i) => (
            <div key={item.id} className="w-full" style={{ aspectRatio: '16 / 9' }}>
              <MarqueeCard item={item} index={i} onOpen={handleOpenItem} />
            </div>
          ))}
        </div>

        <AnimatePresence>
          {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />}
        </AnimatePresence>
      </div>
    );
  }

  // Desktop Art Deco Gold Marquee Layout - fits 100% cleanly inside any desktop/laptop viewport
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#050403] flex flex-col items-center justify-center p-2 md:p-4">
      <div
        className="relative flex-shrink-0"
        style={{
          aspectRatio: '3584 / 1756',
          width: `min(calc(100vw - 24px), calc((100vh - 76px) * ${ASPECT}))`,
          height: `min(calc(100vh - 76px), calc((100vw - 24px) / ${ASPECT}))`,
        }}
      >
        {/* Original gold Art Deco theater marquee frame (optimized WebP) */}
        <img
          src="/assets/experimentspage.webp"
          alt="Experiments Marquee"
          className="absolute inset-0 w-full h-full object-fill select-none"
        />

        {/* Real interactive Art Deco marquee tab bar cleanly replacing the static baked-in tab labels */}
        <div
          className="absolute z-20 flex items-center justify-around px-6"
          style={{
            top: '15.2%',
            left: '3.6%',
            width: '92.8%',
            height: '6.3%',
            background: 'linear-gradient(180deg, #060503 0%, #0d0a06 50%, #050402 100%)',
          }}
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="relative h-full px-8 flex items-center justify-center cursor-pointer transition-all duration-200 group focus-visible:outline-2 focus-visible:outline-[#d4a853]"
              >
                <span
                  className="tracking-[0.22em] uppercase transition-all duration-200"
                  style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 'clamp(1.1rem, 2.1vw, 2.2rem)',
                    color: isActive ? '#f6dc99' : 'rgba(205, 174, 116, 0.5)',
                    textShadow: isActive
                      ? '0 0 14px rgba(235, 185, 90, 0.65), 0 0 28px rgba(212, 150, 50, 0.35)'
                      : 'none',
                  }}
                >
                  {tab.label}
                </span>

                {/* Active glowing brass underline */}
                {isActive && (
                  <motion.div
                    layoutId="marquee-active-tab"
                    className="absolute bottom-1 left-4 right-4 h-[2px]"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, #f6dc99, #d4a24c, #f6dc99, transparent)',
                      boxShadow: '0 0 10px rgba(246, 220, 153, 0.7)',
                    }}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Screening grid inside the gold marquee frame */}
        <div
          className="absolute z-10 overflow-hidden p-2"
          style={{
            top: '23.2%',
            left: '3.6%',
            width: '92.8%',
            height: '72.4%',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`h-full w-full grid gap-2 ${
                activeTab === 'FACT MACHINE'
                  ? 'grid-cols-3 grid-rows-2'
                  : activeTab === 'ANIMATION'
                  ? 'grid-cols-1 grid-rows-1'
                  : 'grid-cols-3 grid-rows-1'
              }`}
            >
              {currentItems.map((item, i) => (
                <MarqueeCard
                  key={item.id}
                  item={item}
                  index={i}
                  onOpen={handleOpenItem}
                  isLarge={activeTab === 'ANIMATION'}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Back to Theater button - sits cleanly below the marquee frame */}
      <div className="w-full flex justify-end max-w-[1600px] px-4 pt-2 z-40">
        <Link to="/">
          <motion.div
            className="cursor-pointer font-serif tracking-[0.2em] uppercase text-sm md:text-base flex items-center gap-2 px-4 py-1.5 rounded-sm bg-black/75 border border-[#c4a882]/45 hover:border-[#c4a882]"
            style={{ color: '#e6d3b3' }}
            whileHover={{ scale: 1.04 }}
          >
            Back to Theater →
          </motion.div>
        </Link>
      </div>

      {/* Screening modal */}
      <AnimatePresence>
        {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />}
      </AnimatePresence>
    </div>
  );
}
