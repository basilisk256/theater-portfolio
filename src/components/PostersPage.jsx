import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useIsMobile } from '../hooks/useIsMobile';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackEvent } from '../utils/analytics';

// Coordinates pixel-matched to postersbackground.jpg (1920 x 1110)
const posters = [
  {
    id: 1,
    title: 'Fish Delivery #95',
    year: '2024',
    image: '/assets/poster-fishdelivery.jpg',
    top: '18.8%',
    left: '2.5%',
    width: '22.3%',
    height: '58.5%',
  },
  {
    id: 2,
    title: 'Frog and Toad Theme',
    year: '2024',
    image: '/assets/poster-frogandtoad.jpg',
    top: '18.8%',
    left: '27.4%',
    width: '22.1%',
    height: '58.5%',
  },
  {
    id: 3,
    title: 'Nocaretown',
    year: '2024',
    image: '/assets/poster-nocaretown.jpg',
    top: '18.8%',
    left: '51.4%',
    width: '22.3%',
    height: '58.5%',
  },
  {
    id: 4,
    title: 'The Jealous Boyfriend and a Man Under the Bed',
    year: '2025',
    image: '/assets/poster-jealousbf.jpg',
    top: '18.8%',
    left: '75.1%',
    width: '22.4%',
    height: '58.5%',
  },
];

const postersPage2 = [
  {
    id: 5,
    title: 'Batch 9e',
    year: '2024',
    image: '/assets/poster-batch9e.jpg',
    top: '18.8%',
    left: '2.5%',
    width: '22.3%',
    height: '58.5%',
  },
  {
    id: 6,
    title: 'Peach Fuzz',
    year: '2024',
    image: '/assets/poster-peachfuzz.jpg',
    top: '18.8%',
    left: '27.4%',
    width: '22.1%',
    height: '58.5%',
  },
  {
    id: 7,
    title: '1,690 Photographs of 9/11 in Stop Motion',
    year: '2023',
    image: '/assets/poster-911.jpg',
    top: '18.8%',
    left: '51.4%',
    width: '22.3%',
    height: '58.5%',
  },
  {
    id: 8,
    title: 'Peach Fuzz (Alt)',
    year: '2024',
    image: '/assets/poster-peachfuzz-alt.jpg',
    top: '18.8%',
    left: '75.1%',
    width: '22.4%',
    height: '58.5%',
  },
];

const postersPage3 = [
  {
    id: 9,
    title: 'Peach Fuzz (Knives)',
    year: '2024',
    image: '/assets/poster-peachfuzz-knives.jpg',
    top: '18.8%',
    left: '2.5%',
    width: '22.3%',
    height: '58.5%',
  },
  {
    id: 10,
    title: 'The Jealous Boyfriend and a Man Under the Bed (Alt)',
    year: '2025',
    image: '/assets/poster-jealousbf-alt.jpg',
    top: '18.8%',
    left: '27.4%',
    width: '22.1%',
    height: '58.5%',
  },
];

const pages = [
  { id: 1, background: '/assets/postersbackground.jpg', posters },
  { id: 2, background: '/assets/postersbackground2.jpg', posters: postersPage2 },
  { id: 3, background: '/assets/postersbackground3.jpg', posters: postersPage3 },
];

const mobilePosters = [
  { mobile: '/assets/postermobile1.jpg', highRes: '/assets/poster-fishdelivery.jpg', title: 'Fish Delivery #95', year: '2024' },
  { mobile: '/assets/postermobile2.jpg', highRes: '/assets/poster-frogandtoad.jpg', title: 'Frog and Toad Theme', year: '2024' },
  { mobile: '/assets/postermobile3.jpg', highRes: '/assets/poster-nocaretown.jpg', title: 'Nocaretown', year: '2024' },
  { mobile: '/assets/postermobile4.jpg', highRes: '/assets/poster-jealousbf.jpg', title: 'The Jealous Boyfriend', year: '2025' },
  { mobile: '/assets/postermobile5.jpg', highRes: '/assets/poster-batch9e.jpg', title: 'Batch 9e', year: '2024' },
  { mobile: '/assets/postermobile6.jpg', highRes: '/assets/poster-peachfuzz.jpg', title: 'Peach Fuzz', year: '2024' },
  { mobile: '/assets/postermobile7.jpg', highRes: '/assets/poster-911.jpg', title: '1,690 Photographs of 9/11', year: '2023' },
  { mobile: '/assets/postermobile8.jpg', highRes: '/assets/poster-peachfuzz-alt.jpg', title: 'Peach Fuzz (Alt)', year: '2024' },
  { mobile: '/assets/postermobile9.jpg', highRes: '/assets/poster-peachfuzz-knives.jpg', title: 'Peach Fuzz (Knives)', year: '2024' },
  { mobile: '/assets/postermobile10.jpg', highRes: '/assets/poster-jealousbf-alt.jpg', title: 'The Jealous Boyfriend (Alt)', year: '2025' },
];

function PosterHotspot({ poster, onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      type="button"
      aria-label={`View poster: ${poster.title}`}
      className="absolute cursor-pointer z-20 transition-all duration-300 flex items-end justify-center pb-3 focus-visible:outline-2 focus-visible:outline-[#c4a882]"
      style={{
        top: poster.top,
        left: poster.left,
        width: poster.width,
        height: poster.height,
        backgroundColor: isHovered ? 'rgba(255, 245, 225, 0.12)' : 'transparent',
        boxShadow: isHovered
          ? '0 0 38px rgba(255, 232, 195, 0.32), inset 0 0 0 1px rgba(196, 168, 130, 0.55)'
          : 'none',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(poster)}
    >
      <span
        className={`px-3 py-1 rounded-sm text-xs tracking-[0.18em] uppercase transition-opacity duration-200 pointer-events-none ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          color: '#f5e6cc',
          backgroundColor: 'rgba(10, 8, 6, 0.84)',
          border: '1px solid rgba(196, 168, 130, 0.45)',
        }}
      >
        Inspect Poster
      </span>
    </button>
  );
}

export default function PostersPage() {
  usePageMeta({
    title: 'Posters',
    description: 'Film poster designs by Luke Wolsko.',
  });

  const [selectedPoster, setSelectedPoster] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [mobilePosterIndex, setMobilePosterIndex] = useState(0);
  const isMobile = useIsMobile();

  // Exact aspect ratio of postersbackground.jpg: 1920 x 1110
  const aspectRatio = 1920 / 1110;
  const totalPages = pages.length;
  const page = pages[currentPage];

  const handleOpenPoster = (poster, device) => {
    trackEvent('poster_view', { title: poster.title, device });
    setSelectedPoster(poster);
  };

  const goToPrevPage = () => {
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const goToNextPage = () => {
    setCurrentPage((prev) => (prev < totalPages - 1 ? prev + 1 : prev));
  };

  const goToPrevMobilePoster = () => {
    setMobilePosterIndex((prev) => (prev > 0 ? prev - 1 : mobilePosters.length - 1));
  };

  const goToNextMobilePoster = () => {
    setMobilePosterIndex((prev) => (prev < mobilePosters.length - 1 ? prev + 1 : 0));
  };

  // Keyboard navigation: Esc closes modal, Left/Right turns poster wall pages
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedPoster(null);
      } else if (!selectedPoster && !isMobile) {
        if (e.key === 'ArrowRight') goToNextPage();
        if (e.key === 'ArrowLeft') goToPrevPage();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPoster, isMobile]);

  // Mobile layout - Full screen swipeable poster carousel with clean tap targets
  if (isMobile) {
    const handleTouchStart = (e) => {
      window._swipeStartX = e.touches[0].clientX;
    };
    const handleTouchEnd = (e) => {
      const diff = window._swipeStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) goToNextMobilePoster();
        else goToPrevMobilePoster();
      }
    };

    const currentMobile = mobilePosters[mobilePosterIndex];

    return (
      <div
        className="h-[100dvh] bg-[#0a0806] flex flex-col relative overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={currentMobile.mobile}
          alt={currentMobile.title}
          className="absolute inset-0 w-full h-full object-contain cursor-pointer select-none"
          onClick={() => handleOpenPoster(currentMobile, 'mobile')}
        />

        {/* Bottom controls gradient backdrop for crisp legibility */}
        <div
          className="absolute bottom-0 left-0 right-0 pt-10 pb-6 px-4 flex flex-col items-center gap-3 z-20"
          style={{
            background: 'linear-gradient(to top, rgba(10,8,6,0.94) 45%, rgba(10,8,6,0) 100%)',
          }}
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#c4a882]/65">
            Tap poster to zoom • Swipe to browse
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={goToPrevMobilePoster}
              className="px-4 py-2 font-serif tracking-[0.15em] uppercase text-lg rounded-sm border border-[#c4a882]/35 bg-black/50 active:bg-[#c4a882]/20"
              style={{ color: '#c4a882' }}
            >
              ‹ Prev
            </button>
            <span className="text-sm font-mono" style={{ color: 'rgba(196, 168, 130, 0.7)' }}>
              {mobilePosterIndex + 1} / {mobilePosters.length}
            </span>
            <button
              type="button"
              onClick={goToNextMobilePoster}
              className="px-4 py-2 font-serif tracking-[0.15em] uppercase text-lg rounded-sm border border-[#c4a882]/35 bg-black/50 active:bg-[#c4a882]/20"
              style={{ color: '#c4a882' }}
            >
              Next ›
            </button>
          </div>

          <Link
            to="/"
            className="px-4 py-1.5 font-serif tracking-[0.2em] uppercase text-sm text-[#c4a882]/85 hover:text-white"
          >
            ← Back to Theater
          </Link>
        </div>

        {/* High-res poster modal */}
        <AnimatePresence>
          {selectedPoster && selectedPoster.highRes && (
            <motion.div
              className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPoster(null)}
            >
              <motion.div
                className="relative max-h-[92dvh] w-full flex flex-col items-center"
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-full flex justify-end mb-2">
                  <button
                    type="button"
                    className="px-3.5 py-1.5 rounded-sm border border-[#c4a882]/40 bg-black/70 text-[#c4a882] text-sm font-serif tracking-widest uppercase"
                    onClick={() => setSelectedPoster(null)}
                  >
                    Close ×
                  </button>
                </div>
                <img
                  src={selectedPoster.highRes}
                  alt={selectedPoster.title}
                  className="max-h-[75dvh] w-auto object-contain"
                  style={{ boxShadow: '0 0 40px rgba(0,0,0,0.85)' }}
                />
                <p className="mt-3 font-serif tracking-wide text-lg text-center" style={{ color: '#c4a882' }}>
                  {selectedPoster.title}
                </p>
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
      {/* Aspect ratio container locked to exact 1920 x 1110 poster wall art */}
      <div
        className="relative flex-shrink-0"
        style={{
          width: '100%',
          height: '100%',
          minWidth: `calc(100vh * ${aspectRatio})`,
          minHeight: `calc(100vw / ${aspectRatio})`,
          aspectRatio: '1920 / 1110',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={page.background}
            src={page.background}
            alt={`Poster gallery wall ${currentPage + 1}`}
            className="absolute inset-0 w-full h-full object-fill select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        </AnimatePresence>

        {/* Pixel-aligned poster hotspots */}
        {page.posters.map((poster) => (
          <PosterHotspot
            key={poster.id}
            poster={poster}
            onClick={(p) => handleOpenPoster(p, 'desktop')}
          />
        ))}
      </div>

      {/* Previous wall arrow */}
      {currentPage > 0 && (
        <motion.button
          type="button"
          aria-label="Previous poster wall"
          className="fixed left-5 top-1/2 -translate-y-1/2 z-30 cursor-pointer w-14 h-24 rounded-sm flex items-center justify-center bg-black/55 border border-[#c4a882]/40 hover:bg-black/80 hover:border-[#c4a882] transition-colors"
          onClick={goToPrevPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.06, x: -3 }}
        >
          <span
            className="text-6xl font-serif leading-none pb-2"
            style={{
              color: '#c4a882',
              textShadow: '0 0 18px rgba(196, 168, 130, 0.5)',
            }}
          >
            ‹
          </span>
        </motion.button>
      )}

      {/* Next wall arrow */}
      {currentPage < totalPages - 1 && (
        <motion.button
          type="button"
          aria-label="Next poster wall"
          className="fixed right-5 top-1/2 -translate-y-1/2 z-30 cursor-pointer w-14 h-24 rounded-sm flex items-center justify-center bg-black/55 border border-[#c4a882]/40 hover:bg-black/80 hover:border-[#c4a882] transition-colors"
          onClick={goToNextPage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.06, x: 3 }}
        >
          <span
            className="text-6xl font-serif leading-none pb-2"
            style={{
              color: '#c4a882',
              textShadow: '0 0 18px rgba(196, 168, 130, 0.5)',
            }}
          >
            ›
          </span>
        </motion.button>
      )}

      {/* Wall page indicator dots */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2 rounded-sm bg-black/70 border border-[#c4a882]/30">
        {pages.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setCurrentPage(idx)}
            aria-label={`Poster wall ${idx + 1}`}
            className={`cursor-pointer px-2 py-0.5 text-xs tracking-[0.2em] uppercase transition-colors ${
              currentPage === idx ? 'text-[#f5e6cc]' : 'text-[#c4a882]/45 hover:text-[#c4a882]'
            }`}
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {idx + 1}
          </button>
        ))}
        <span className="text-[11px] tracking-[0.18em] uppercase text-[#c4a882]/50 border-l border-[#c4a882]/25 pl-3">
          Wall {currentPage + 1} / {totalPages}
        </span>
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
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          whileHover={{ scale: 1.04 }}
        >
          Back to Theater →
        </motion.div>
      </Link>

      {/* Expanded poster modal */}
      <AnimatePresence>
        {selectedPoster && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPoster(null)}
          >
            <motion.div
              className="relative max-h-[92vh] max-w-4xl flex flex-col items-center"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex justify-end mb-2">
                <button
                  type="button"
                  className="cursor-pointer px-4 py-1.5 rounded-sm bg-black/80 border border-[#c4a882]/45 text-[#e6d3b3] hover:text-white hover:border-[#c4a882] text-sm font-serif tracking-widest uppercase transition-colors"
                  onClick={() => setSelectedPoster(null)}
                >
                  Close ×
                </button>
              </div>

              <img
                src={selectedPoster.image}
                alt={selectedPoster.title}
                className="max-h-[76vh] w-auto object-contain"
                style={{ boxShadow: '0 0 60px rgba(0,0,0,0.85)' }}
              />

              <div className="text-center mt-3">
                <p className="text-white/50 text-xs uppercase tracking-widest mb-0.5">
                  Poster Design
                </p>
                <h2 className="text-xl font-serif tracking-wide" style={{ color: '#c4a882' }}>
                  {selectedPoster.title}
                </h2>
                <p className="text-white/45 text-sm">{selectedPoster.year}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
