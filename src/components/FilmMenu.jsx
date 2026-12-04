import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const films = [
  {
    id: 1,
    title: 'THE JEALOUS BOYFRIEND AND A MAN UNDER THE BED',
    year: '2025',
    color: '#1a1a2e',
    textColor: '#ffffff',
    thumbnail: '/assets/thumbnails/jealousbf.png',
    titleImage: '/assets/titles/jealousbf.png',
    titleScale: 1.08,
    featured: true,
    videoUrl: 'https://youtu.be/aKyOTh-tpYk',
  },
  {
    id: 2,
    title: 'BATCH 9e',
    year: '2024',
    color: '#0f3460',
    textColor: '#e94560',
    thumbnail: '/assets/thumbnails/batch9e.jpg',
    titleImage: '/assets/titles/batch9e.png',
    videoUrl: 'https://youtu.be/H3ljzv12g5E',
  },
  {
    id: 3,
    title: 'FISH DELIVERY #95',
    year: '2024',
    color: '#16213e',
    textColor: '#f1f1f1',
    thumbnail: '/assets/thumbnails/fishdelivery.jpg',
    titleImage: '/assets/titles/fishdelivery.png',
    videoUrl: 'https://youtu.be/1ASspcJOmys',
  },
  {
    id: 4,
    title: '1690 PHOTOGRAPHS OF 9/11 IN STOP MOTION',
    year: '2023',
    color: '#1a1a1a',
    textColor: '#c4a35a',
    thumbnail: '/assets/thumbnails/911thumbnail.png',
    titleImage: '/assets/titles/1690.png',
    titleScale: 1.15,
    videoUrl: 'https://youtu.be/8IJGYRLbktw',
  },
  {
    id: 5,
    title: 'FROG AND TOAD THEME',
    year: '2024',
    color: '#1e5128',
    textColor: '#d8e9a8',
    thumbnail: '/assets/thumbnails/frogandtoad.png',
    titleImage: '/assets/titles/frogandtoad.png',
    titleScale: 1.15,
    videoUrl: 'https://youtu.be/3tG_8cL3CkM',
  },
];

// Memoized dust particle component so particles stay smooth across hover updates
function DustParticles({ active }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        x: ((i * 37.3 + 11) % 96) + 2,
        y: ((i * 53.7 + 7) % 94) + 3,
        size: (i % 3) * 0.7 + 1,
        duration: (i % 4) * 0.8 + 2.4,
        delay: (i % 5) * 0.45,
      })),
    []
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-30">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/60"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={
            active
              ? {
                  y: [0, -18, 0],
                  x: [0, 5, -5, 0],
                  opacity: [0, 0.75, 0],
                }
              : { opacity: 0 }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export default function FilmMenu({ onSelectFilm }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const getBeamTarget = (index) => {
    if (index === null) return { x: 50, y: 50 };
    if (index === 0) return { x: 50, y: 18 };
    const subIdx = index - 1;
    const row = Math.floor(subIdx / 2) + 1;
    const col = subIdx % 2;
    return {
      x: col === 0 ? 25 : 75,
      y: row === 1 ? 52 : 84,
    };
  };

  const beamTarget = getBeamTarget(hoveredIndex);

  return (
    <motion.div
      className="absolute inset-0 w-full h-full bg-[#0a0a0a]"
      initial={{ opacity: 0.92 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Main projector beam */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-40"
        animate={{
          background:
            hoveredIndex !== null
              ? `radial-gradient(ellipse 65% 80% at ${beamTarget.x}% ${beamTarget.y}%, rgba(255,248,220,0.25) 0%, rgba(255,248,220,0.1) 30%, transparent 60%)`
              : `radial-gradient(ellipse 120% 120% at 50% 50%, rgba(255,248,220,0.12) 0%, rgba(255,248,220,0.05) 40%, transparent 70%)`,
        }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      />

      {/* Projector light cone */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-40"
        style={{
          background:
            'conic-gradient(from 45deg at -20% 120%, transparent 0deg, rgba(255,245,200,0.08) 20deg, rgba(255,245,200,0.15) 35deg, rgba(255,245,200,0.08) 50deg, transparent 70%)',
        }}
        animate={{ opacity: hoveredIndex !== null ? 0.3 : 0.9 }}
        transition={{ duration: 0.4 }}
      />

      {/* Animated dust particles in projector beam */}
      <DustParticles active={true} />

      {/* Subtle film flicker overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-50 mix-blend-overlay"
        animate={{ opacity: [0.02, 0.045, 0.02, 0.035, 0.02] }}
        transition={{ duration: 0.35, repeat: Infinity, ease: 'steps(5)' }}
        style={{ backgroundColor: 'white' }}
      />

      {/* 5-Film Grid: featured premiere spans full top row, 4 films in 2x2 below (zero empty dead tile) */}
      <div className="absolute inset-0 w-full h-full grid grid-cols-2 grid-rows-3 gap-[2px] bg-black">
        {films.map((film, index) => {
          const isHovered = hoveredIndex === index;
          const isOtherHovered = hoveredIndex !== null && hoveredIndex !== index;

          return (
            <motion.button
              key={film.id}
              type="button"
              aria-label={`Watch ${film.title} (${film.year})`}
              className={`
                relative overflow-hidden cursor-pointer
                flex items-center justify-center
                font-typewriter text-[10px] sm:text-xs md:text-sm lg:text-base
                leading-tight text-center
                focus-visible:outline-2 focus-visible:outline-[#c4a882]
                ${film.featured ? 'col-span-2' : ''}
              `}
              style={{
                backgroundColor: film.color,
                color: film.textColor,
              }}
              onClick={() => onSelectFilm(film)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              animate={{ zIndex: isHovered ? 20 : 1 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.25 }}
            >
              {/* Thumbnail with smooth zoom on hover */}
              {film.thumbnail && (
                <img
                  src={film.thumbnail}
                  alt=""
                  className={`absolute inset-0 z-0 w-full h-full object-cover transition-transform duration-500 ${
                    isHovered ? 'scale-105' : 'scale-100'
                  }`}
                />
              )}

              {/* Base dark overlay */}
              <motion.div
                className="absolute inset-0 bg-black z-[5]"
                initial={{ opacity: 0.34 }}
                animate={{
                  opacity: isHovered ? 0.16 : isOtherHovered ? 0.68 : 0.34,
                }}
                transition={{ duration: 0.35 }}
              />

              {/* Focused projector spotlight on hovered tile */}
              <AnimatePresence>
                {isHovered && (
                  <>
                    <motion.div
                      className="absolute inset-0 pointer-events-none z-10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      style={{
                        background:
                          'radial-gradient(ellipse 80% 100% at 50% 50%, rgba(255,250,230,0.28) 0%, rgba(255,250,230,0.12) 45%, transparent 72%)',
                        boxShadow: 'inset 0 0 26px rgba(255,248,220,0.35)',
                      }}
                    />
                  </>
                )}
              </AnimatePresence>

              {/* Film title graphic */}
              <motion.div
                className="absolute inset-0 z-20 flex items-center justify-center"
                animate={{ opacity: isOtherHovered ? 0.45 : 1 }}
                transition={{ duration: 0.25 }}
              >
                {film.titleImage ? (
                  <img
                    src={film.titleImage}
                    alt={film.title}
                    className={`w-full h-full object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] ${
                      film.featured ? 'p-3' : 'p-4'
                    }`}
                    style={{ transform: film.titleScale ? `scale(${film.titleScale})` : 'none' }}
                  />
                ) : (
                  <span className="relative px-2 py-1 max-w-[90%] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                    {film.title}
                  </span>
                )}
              </motion.div>

              {/* Subtle PLAY cue on hover */}
              <AnimatePresence>
                {isHovered && (
                  <motion.span
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2 }}
                    className="absolute bottom-2 right-2.5 z-30 px-2 py-0.5 rounded-sm text-[10px] tracking-[0.2em] uppercase pointer-events-none"
                    style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      color: '#f5e6cc',
                      backgroundColor: 'rgba(10, 8, 6, 0.72)',
                      border: '1px solid rgba(196, 168, 130, 0.5)',
                    }}
                  >
                    ▶ WATCH • {film.year}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Film grain texture */}
              <div
                className="absolute inset-0 pointer-events-none opacity-10 mix-blend-overlay z-30"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
              />
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
