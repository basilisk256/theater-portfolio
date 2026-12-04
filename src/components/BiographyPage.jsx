import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../hooks/useIsMobile';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackEvent } from '../utils/analytics';

function BioContent() {
  return (
    <div className="text-sm leading-relaxed space-y-4" style={{ color: '#b8b0a6' }}>
      <p>
        Luke Wolsko is a filmmaker, director, and creative producer from Boulder, Colorado, based in New York. He graduated from NYU&apos;s Film &amp; Television program with a minor in the Business of Entertainment, Media, and Technology.
      </p>
      <p>
        He works across live-action narrative, stop motion animation, broadcast direction, 3D/AI commercial production, and experimental video — always with the aim of telling the truth, regardless of form. His projects often explore myth and memory through a visual, hands-on process.
      </p>
      <p>
        He currently leads video, broadcast, and commercial production at Fact Machine (including directing Fact Machine News Network&apos;s live shows, commercials, 3D explainers, and custom production tooling). He has also worked with Metalwork Pictures under director Andrew Levitas, Cygnet Gin, Factory 25, JV8 Casting, and contributed hand-drawn animation to Caveh Zahedi&apos;s upcoming documentary.
      </p>
    </div>
  );
}

function ResumeContent({ compact = false }) {
  return (
    <div className={`text-sm leading-relaxed ${compact ? 'space-y-4' : 'space-y-6'}`} style={{ color: '#b8b0a6' }}>
      <div>
        <h3 className="text-[#e6d3b3] font-medium tracking-wider uppercase text-xs mb-2">Experience</h3>
        <ul className={`space-y-1.5 ${compact ? 'text-xs' : 'text-sm'}`}>
          <li>
            <span className="text-white/90">Fact Machine / Fact Machine News Network</span> — Director (Mar 2025 – Present)
            <span className="block text-white/50 text-xs mt-0.5">
              Directing live multi-cam FNN broadcasts, commercials, 3D/AI spots, social reels, and custom OBS/post-production tools.
            </span>
          </li>
          <li>
            <span className="text-white/90">Metalwork Pictures</span> — Assistant to Director Andrew Levitas (Sep 2024 – Present)
          </li>
          <li>
            <span className="text-white/90">Cygnet Gin</span> — Creative Assistant &amp; Web Redesign (Dec 2024 – Present)
          </li>
          <li>
            <span className="text-white/90">JV8 Casting</span> — Casting Intern (Jan 2025 – Sep 2025)
          </li>
          <li>
            <span className="text-white/90">Factory 25</span> — Distribution &amp; Production Intern (May 2024 – May 2025)
          </li>
          <li>
            <span className="text-white/90">Caveh Zahedi</span> — Stop-Motion / Hand-Drawn Animator (May 2024 – Feb 2025)
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-[#e6d3b3] font-medium tracking-wider uppercase text-xs mb-2">Selected Films</h3>
        <ul className={`space-y-1 ${compact ? 'text-xs' : 'text-sm'}`}>
          <li>
            <em>The Jealous Boyfriend and a Man Under the Bed</em> (2025) — Writer / Director
          </li>
          <li>
            <em>Fish Delivery #95</em> (2022) — Director (Best Stop Motion Animated Film, Allentown Film Festival)
          </li>
          <li>
            <em>Frog and Toad Theme</em> (2024) — Director
          </li>
          <li>
            <em>Batch 9e</em> (2024) — Director
          </li>
          <li>
            <em>Nocaretown</em> (2025) &amp; <em>Listen</em> (2024) — Producer
          </li>
        </ul>
      </div>

      <div>
        <h3 className="text-[#e6d3b3] font-medium tracking-wider uppercase text-xs mb-2">Education &amp; Awards</h3>
        <p className={compact ? 'text-xs' : 'text-sm'}>
          New York University — B.A. Film &amp; Television, Minor in Business of Media &amp; Entertainment (May 2025, GPA: 3.93)
        </p>
        <p className="text-xs text-white/50 mt-1">
          Lafayette College (2021–2023) • Marquis Fellow Scholarship • CaPA Scholar ($10,000 Short Filmmaking Grant)
        </p>
      </div>

      <div>
        <h3 className="text-[#e6d3b3] font-medium tracking-wider uppercase text-xs mb-2">Tools &amp; Craft</h3>
        <div className={`space-y-1.5 ${compact ? 'text-xs' : 'text-sm'}`}>
          <p>
            <span className="text-white/75">Directing &amp; Post:</span> Premiere Pro, After Effects, DaVinci Resolve, Photoshop, Stop Motion, Live Broadcast Switching (OBS)
          </p>
          <p>
            <span className="text-white/75">3D, Motion &amp; AI Pipelines:</span> Blender, Remotion, Veo, Kling, Sora, Runway, Midjourney, ElevenLabs, ComfyUI / generative compositing
          </p>
          <p>
            <span className="text-white/75">Code &amp; Tooling:</span> React, JavaScript/TypeScript, Python, HTML/CSS, OBS Plugins, Claude Code workflows
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-5 pt-4 border-t border-white/10">
        <a
          href="https://www.imdb.com/name/nm15865993/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('contact_click', { platform: 'IMDB_BIO' })}
          className="text-[#c4a882] hover:text-white transition-colors tracking-widest text-xs uppercase"
        >
          IMDb ↗
        </a>
        <a
          href="https://www.linkedin.com/in/luke-wolsko/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('contact_click', { platform: 'LINKEDIN_BIO' })}
          className="text-[#c4a882] hover:text-white transition-colors tracking-widest text-xs uppercase"
        >
          LinkedIn ↗
        </a>
        <a
          href="/LukeWolsko_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('resume_download')}
          className="text-[#c4a882] hover:text-white transition-colors tracking-widest text-xs uppercase"
        >
          PDF Resume ↗
        </a>
      </div>
    </div>
  );
}

export default function BiographyPage() {
  usePageMeta({
    title: 'Biography',
    description: 'Biography, experience, and resume for filmmaker and director Luke Wolsko.',
  });

  const [showPanel, setShowPanel] = useState(false);
  const [activeTab, setActiveTab] = useState('bio');
  const [deskHovered, setDeskHovered] = useState(false);
  const isMobile = useIsMobile();

  const aspectRatio = 16 / 9;

  const openPanel = (device) => {
    trackEvent('bio_open', { device });
    setShowPanel(true);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowPanel(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (isMobile) {
    return (
      <div className="h-[100dvh] bg-[#0a0908] relative overflow-hidden">
        <video
          src="/assets/mobile-biography-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />

        {/* Large tap area over person/desk */}
        <button
          type="button"
          aria-label="Open Biography and Resume"
          className="absolute cursor-pointer bg-transparent border-0"
          style={{ top: '6%', left: '8%', width: '84%', height: '68%' }}
          onClick={() => openPanel('mobile')}
        />

        {/* Clear bottom controls */}
        <div
          className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-8 pt-10 gap-3 z-20"
          style={{
            background: 'linear-gradient(to top, rgba(10,9,8,0.92) 45%, rgba(10,9,8,0) 100%)',
          }}
        >
          <motion.button
            type="button"
            onClick={() => openPanel('mobile')}
            className="px-6 py-2.5 rounded-sm border border-[#c4a882]/55 bg-black/65 font-serif tracking-[0.2em] uppercase text-base"
            style={{
              color: '#e6d3b3',
              boxShadow: '0 0 22px rgba(196, 168, 130, 0.25)',
            }}
            whileTap={{ scale: 0.96 }}
          >
            Tap to View Bio &amp; Resume
          </motion.button>

          <Link
            to="/"
            className="px-4 py-1.5 font-serif tracking-[0.2em] uppercase text-sm text-[#c4a882]/85 hover:text-white"
          >
            ← Back to Theater
          </Link>
        </div>

        {/* Bio Panel Modal */}
        <AnimatePresence>
          {showPanel && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPanel(false)}
            >
              <motion.div
                className="relative w-full max-w-md max-h-[88dvh] overflow-y-auto rounded-lg"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  background: 'linear-gradient(145deg, rgba(42, 36, 32, 0.98) 0%, rgba(22, 19, 17, 0.98) 100%)',
                  border: '2px solid #4a3f37',
                  padding: '22px',
                }}
              >
                <button
                  type="button"
                  aria-label="Close Biography"
                  className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center text-white/65 hover:text-white text-2xl cursor-pointer"
                  onClick={() => setShowPanel(false)}
                >
                  ×
                </button>

                <div className="flex justify-center mb-3 mt-1">
                  <img
                    src="/assets/headshot.jpg"
                    alt="Luke Wolsko"
                    className="w-28 h-auto rounded"
                    style={{ boxShadow: '0 0 20px rgba(0,0,0,0.5)' }}
                  />
                </div>

                <h2 className="text-xl font-serif tracking-wide text-center mb-4" style={{ color: '#c4a882' }}>
                  Luke Wolsko
                </h2>

                <div className="flex gap-6 justify-center mb-5 border-b border-white/10 pb-2">
                  {['bio', 'resume'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={`px-3 py-1.5 font-serif tracking-[0.2em] text-sm uppercase transition-colors cursor-pointer ${
                        activeTab === tab
                          ? 'text-[#f5e6cc] border-b border-[#c4a882]'
                          : 'text-white/45'
                      }`}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {activeTab === 'bio' ? <BioContent /> : <ResumeContent compact={true} />}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Desktop layout
  return (
    <div className="relative w-screen h-screen overflow-auto bg-[#0a0908] flex items-center justify-center">
      <div
        className="relative flex-shrink-0"
        style={{
          width: '100%',
          height: '100%',
          minWidth: `calc(100vh * ${aspectRatio})`,
          minHeight: `calc(100vw / ${aspectRatio})`,
          aspectRatio: '16 / 9',
        }}
      >
        <video
          src="/assets/biography-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Generous clickable desk area with subtle warm glow on hover */}
        <button
          type="button"
          aria-label="Open Biography and Resume"
          className="absolute cursor-pointer z-20 rounded-md transition-all duration-300 bg-transparent border-0 focus-visible:outline-2 focus-visible:outline-[#c4a882]"
          style={{
            top: '48%',
            left: '26%',
            width: '48%',
            height: '44%',
            boxShadow: deskHovered ? 'inset 0 0 60px rgba(196, 168, 130, 0.2)' : 'none',
          }}
          onMouseEnter={() => setDeskHovered(true)}
          onMouseLeave={() => setDeskHovered(false)}
          onClick={() => openPanel('desktop')}
        />

        {/* Clear clickable gold theater CTA button on desk */}
        <motion.button
          type="button"
          onClick={() => openPanel('desktop')}
          onMouseEnter={() => setDeskHovered(true)}
          onMouseLeave={() => setDeskHovered(false)}
          className="absolute z-30 cursor-pointer px-6 py-2.5 rounded-sm text-xl md:text-2xl tracking-[0.26em] uppercase font-serif transition-colors"
          style={{
            top: '80%',
            left: '50%',
            transform: 'translateX(-50%)',
            color: deskHovered ? '#fff4df' : '#d4ba94',
            backgroundColor: deskHovered ? 'rgba(20, 16, 12, 0.84)' : 'rgba(10, 8, 6, 0.62)',
            border: deskHovered
              ? '1px solid rgba(215, 185, 138, 0.85)'
              : '1px solid rgba(196, 168, 130, 0.45)',
            boxShadow: deskHovered
              ? '0 0 28px rgba(196, 168, 130, 0.4)'
              : '0 0 16px rgba(0, 0, 0, 0.7)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: showPanel ? 0 : 1 }}
          transition={{ delay: 0.35 }}
        >
          Click Desk to View Bio
        </motion.button>
      </div>

      {/* Back to Theater button */}
      <Link to="/">
        <motion.div
          className="fixed z-30 cursor-pointer font-serif tracking-[0.2em] uppercase text-base flex items-center gap-2 px-4 py-2 rounded-sm bg-black/70 border border-[#c4a882]/40 hover:border-[#c4a882]"
          style={{
            bottom: '32px',
            right: '36px',
            color: '#e6d3b3',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: showPanel ? 0 : 1 }}
          transition={{ delay: 0.25 }}
          whileHover={{ scale: 1.04 }}
        >
          Back to Theater →
        </motion.div>
      </Link>

      {/* Bio Panel Modal */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPanel(false)}
          >
            <motion.div
              className="relative max-w-5xl w-full max-h-[88vh] overflow-y-auto"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'linear-gradient(145deg, rgba(42, 36, 32, 0.98) 0%, rgba(22, 19, 17, 0.98) 100%)',
                border: '2px solid #4a3f37',
                borderRadius: '8px',
                padding: '32px',
                boxShadow: '0 0 60px rgba(0,0,0,0.85)',
              }}
            >
              <button
                type="button"
                aria-label="Close Biography"
                className="absolute top-4 right-5 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white text-2xl cursor-pointer"
                onClick={() => setShowPanel(false)}
              >
                ×
              </button>

              <div className="flex gap-8 mb-6 border-b border-white/10 pb-3">
                {['bio', 'resume'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`cursor-pointer px-2 py-1 font-serif tracking-[0.22em] text-sm uppercase transition-colors ${
                      activeTab === tab
                        ? 'text-[#f5e6cc] border-b-2 border-[#c4a882]'
                        : 'text-white/45 hover:text-white/75'
                    }`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {activeTab === 'bio' ? (
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="flex-shrink-0">
                    <img
                      src="/assets/headshot.jpg"
                      alt="Luke Wolsko"
                      className="w-72 h-auto rounded"
                      style={{ boxShadow: '0 0 30px rgba(0,0,0,0.55)' }}
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-serif tracking-wide mb-4" style={{ color: '#c4a882' }}>
                      Luke Wolsko
                    </h2>
                    <BioContent />
                  </div>
                </div>
              ) : (
                <ResumeContent />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
