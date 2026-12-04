import { useEffect } from 'react';
import { motion } from 'framer-motion';

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  const longMatch = url.match(/youtube\.com\/watch\?v=([^&]+)/);
  if (longMatch) return `https://www.youtube.com/embed/${longMatch[1]}`;
  return null;
}

export default function VideoPlayer({ film, onBack }) {
  const youtubeEmbedUrl = getYouTubeEmbedUrl(film.videoUrl);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-between w-full h-full bg-[#080706] px-3 py-2.5"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
    >
      {/* Top control bar */}
      <div className="w-full flex items-center justify-between gap-2 z-20 flex-shrink-0">
        <motion.button
          type="button"
          onClick={onBack}
          className="cursor-pointer px-2.5 py-1 rounded-sm text-xs tracking-[0.18em] uppercase transition-colors"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            color: '#e6d3b3',
            backgroundColor: 'rgba(26, 22, 18, 0.9)',
            border: '1px solid rgba(196, 168, 130, 0.45)',
          }}
          whileHover={{ x: -2, borderColor: 'rgba(196, 168, 130, 0.9)' }}
          whileTap={{ scale: 0.97 }}
        >
          ← All Films
        </motion.button>

        {film.videoUrl && (
          <a
            href={film.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] tracking-[0.16em] uppercase text-[#c4a882]/75 hover:text-[#f5e6cc] transition-colors"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Open on YouTube ↗
          </a>
        )}
      </div>

      {/* Video Container */}
      <div className="relative w-full flex-1 min-h-0 my-1.5 flex items-center justify-center">
        <div className="relative w-full h-full max-w-full max-h-full aspect-video bg-black rounded-sm overflow-hidden border border-[#c4a882]/20">
          {youtubeEmbedUrl ? (
            <iframe
              src={`${youtubeEmbedUrl}?autoplay=1&rel=0&modestbranding=1&controls=1`}
              title={film.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : film.videoUrl ? (
            <video
              src={film.videoUrl}
              controls
              className="w-full h-full object-contain"
              autoPlay
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#c4a882]/70 px-6 text-center">
              <p className="font-typewriter text-sm tracking-wider">SCREENING UNAVAILABLE</p>
            </div>
          )}
        </div>
      </div>

      {/* Readable film metadata */}
      <div className="w-full text-center flex-shrink-0 truncate">
        <p
          className="text-[11px] tracking-[0.2em] uppercase truncate"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            color: 'rgba(196, 168, 130, 0.78)',
          }}
        >
          {film.title}
          {film.year ? ` • ${film.year}` : ''}
        </p>
      </div>
    </motion.div>
  );
}
