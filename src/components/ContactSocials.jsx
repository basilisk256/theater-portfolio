import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackEvent } from '../utils/analytics';

// Coordinates pixel-matched to contactpagebackground.jpg (1920 x 1025)
const contactLinks = [
  { label: 'EMAIL', url: 'mailto:wolskoluke@gmail.com', top: '5.5%', left: '9.2%', width: '18.2%', height: '13%', skewY: 2 },
  { label: 'INSTAGRAM', url: 'https://www.instagram.com/lukewolsko/', top: '19.5%', left: '9.8%', width: '19.8%', height: '10%', skewY: 0 },
  { label: 'LINKEDIN', url: 'https://www.linkedin.com/in/luke-wolsko/', top: '30.2%', left: '10%', width: '19.4%', height: '10%', skewY: -1.5 },
  { label: 'YOUTUBE', url: 'https://www.youtube.com/@lukewolsko', top: '50.5%', left: '10.2%', width: '16.8%', height: '10.5%', skewY: -6 },
  { label: 'IMDB', url: 'https://www.imdb.com/name/nm15865993/', top: '61.5%', left: '10.2%', width: '11%', height: '10%', skewY: -6.5 },
  { label: 'LETTERBOXD', url: 'https://letterboxd.com/lukewolsko/', top: '69.5%', left: '10.2%', width: '20.8%', height: '11.5%', skewY: -8 },
  { label: 'BACK TO SITE', path: '/', top: '81.5%', left: '10.2%', width: '21.8%', height: '12%', skewY: -9.5 },
];

function SignHotspot({ label, url, path, top, left, width, height, skewY = 0, isMobile = false }) {
  const handleClick = () => {
    if (!path) {
      trackEvent('contact_click', { platform: label, device: isMobile ? 'mobile' : 'desktop' });
    }
  };

  const hotspotStyle = {
    top,
    left,
    width,
    height,
    transform: skewY ? `skewY(${skewY}deg)` : 'none',
  };

  const inner = (
    <motion.div
      className="w-full h-full rounded-[2px] transition-colors active:bg-white/20"
      whileHover={
        !isMobile
          ? {
              backgroundColor: 'rgba(255, 255, 255, 0.14)',
              boxShadow: '0 0 28px rgba(255, 240, 210, 0.45), inset 0 0 14px rgba(255, 255, 255, 0.16)',
            }
          : {}
      }
      transition={{ duration: 0.18 }}
    />
  );

  if (path) {
    return (
      <Link
        to={path}
        aria-label={label}
        title={label}
        className="absolute z-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c4a882]"
        style={hotspotStyle}
      >
        {inner}
      </Link>
    );
  }

  return (
    <a
      href={url}
      target={url.startsWith('mailto:') ? undefined : '_blank'}
      rel={url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
      aria-label={label}
      title={label}
      onClick={handleClick}
      className="absolute z-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c4a882]"
      style={hotspotStyle}
    >
      {inner}
    </a>
  );
}

// Deterministic pseudo-random helper so city lights stay rock-solid across re-renders
function seeded(i, salt) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export default function ContactSocials() {
  usePageMeta({
    title: 'Contact',
    description: 'Contact filmmaker Luke Wolsko. Email, Instagram, LinkedIn, YouTube, IMDb, and Letterboxd.',
  });

  const isMobile = useIsMobile();

  // Image dimensions: 1920 x 1025
  const aspectRatio = 1920 / 1025;
  // On mobile, frame the left 36% signpost column (691 x 1025) so the exact same image coordinates stay 100% pixel-locked
  const mobileCropFraction = 0.36;
  const mobileAspect = (1920 * mobileCropFraction) / 1025;

  const cityLights = useMemo(() => {
    const paletteA = ['#ffcc66', '#ffffff', '#ff9944', '#ffffaa'];
    const paletteB = ['#ffffff', '#ffffcc', '#ffeeaa', '#ffcc66'];

    const makeCluster = (count, leftBase, leftSpan, topBase, topSpan, salt, palette) =>
      Array.from({ length: count }, (_, i) => ({
        key: `${salt}-${i}`,
        left: leftBase + seeded(i, salt) * leftSpan,
        top: topBase + seeded(i, salt + 1) * topSpan,
        size: seeded(i, salt + 2) * 2 + 0.6,
        duration: seeded(i, salt + 3) * 3 + 3,
        delay: seeded(i, salt + 4) * 3,
        brightness: i % 2 === 0 ? 3 : 2,
        color: palette[Math.floor(seeded(i, salt + 5) * palette.length)],
      }));

    return [
      ...makeCluster(30, 50, 6, 25, 15, 10, paletteA),
      ...makeCluster(80, 85, 14, 20, 25, 20, paletteB),
      ...makeCluster(40, 35, 10, 15, 20, 30, paletteA),
    ];
  }, []);

  if (isMobile) {
    return (
      <div className="h-[100dvh] w-screen bg-[#0a0f0a] flex items-center justify-center overflow-hidden">
        <div
          className="relative overflow-hidden"
          style={{
            aspectRatio: `${Math.round(1920 * mobileCropFraction)} / 1025`,
            height: `min(100dvh, calc(100vw / ${mobileAspect}))`,
            width: `min(100vw, calc(100dvh * ${mobileAspect}))`,
          }}
        >
          {/* Full-width inner coordinate stage shifted to show the signpost column with zero hotspot drift */}
          <div
            className="absolute top-0 left-0 h-full"
            style={{ width: `${100 / mobileCropFraction}%` }}
          >
            <img
              src="/assets/contactpagebackground.jpg"
              alt="Contact Luke Wolsko"
              className="absolute inset-0 w-full h-full object-fill select-none"
            />

            {contactLinks.map((link) => (
              <SignHotspot key={link.label} {...link} isMobile={true} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen overflow-auto bg-[#0a0f0a] flex items-center justify-center">
      <div
        className="relative flex-shrink-0"
        style={{
          width: '100%',
          height: '100%',
          minWidth: `calc(100vh * ${aspectRatio})`,
          minHeight: `calc(100vw / ${aspectRatio})`,
          aspectRatio: '1920 / 1025',
        }}
      >
        <img
          src="/assets/contactpagebackground.jpg"
          alt="Contact Luke Wolsko"
          className="absolute inset-0 w-full h-full object-fill select-none"
        />

        {/* Twinkling LA skyline lights (memoized) */}
        <div className="absolute inset-0 pointer-events-none">
          {cityLights.map((light) => (
            <motion.div
              key={light.key}
              className="absolute rounded-full"
              style={{
                left: `${light.left}%`,
                top: `${light.top}%`,
                width: `${light.size}px`,
                height: `${light.size}px`,
                backgroundColor: light.color,
                boxShadow: `0 0 ${light.size * 4}px ${light.size * 2}px currentColor`,
                filter: `blur(${light.size * 0.8}px) brightness(${light.brightness})`,
              }}
              animate={{ opacity: [1, 1, 1, 0.2, 0.2, 1] }}
              transition={{
                duration: light.duration,
                repeat: Infinity,
                delay: light.delay,
                type: 'tween',
                ease: 'linear',
              }}
            />
          ))}
        </div>

        {/* Airplanes crossing night sky */}
        <div
          className="absolute pointer-events-none overflow-hidden"
          style={{ top: 0, left: '28%', right: 0, bottom: 0 }}
        >
          <motion.div
            className="absolute"
            style={{ top: '12%' }}
            animate={{ left: ['100%', '-10%'] }}
            transition={{ duration: 45, repeat: Infinity, ease: 'linear', repeatDelay: 20 }}
          >
            <div
              className="relative"
              style={{ width: '8px', height: '2px', backgroundColor: '#888', boxShadow: '0 0 3px rgba(255,255,255,0.3)' }}
            >
              <motion.div
                className="absolute rounded-full"
                style={{ width: '3px', height: '3px', top: '-1px', left: '0px', backgroundColor: '#ff0000' }}
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <motion.div
                className="absolute rounded-full"
                style={{ width: '2px', height: '2px', top: '-0.5px', right: '0px', backgroundColor: '#00ff00' }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <motion.div
                className="absolute rounded-full"
                style={{ width: '2px', height: '2px', top: '0px', left: '3px', backgroundColor: '#ffffff', boxShadow: '0 0 4px #ffffff' }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.1, repeat: Infinity, repeatDelay: 1.2 }}
              />
            </div>
          </motion.div>

          <motion.div
            className="absolute"
            style={{ top: '8%' }}
            animate={{ left: ['-5%', '105%'] }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear', delay: 30, repeatDelay: 40 }}
          >
            <div
              className="relative"
              style={{ width: '6px', height: '1.5px', backgroundColor: '#666', boxShadow: '0 0 2px rgba(255,255,255,0.2)' }}
            >
              <motion.div
                className="absolute rounded-full"
                style={{ width: '2px', height: '2px', top: '-0.5px', left: '2px', backgroundColor: '#ff0000' }}
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>

        {/* Clickable signpost hotspots */}
        {contactLinks.map((link) => (
          <SignHotspot key={link.label} {...link} isMobile={false} />
        ))}
      </div>
    </div>
  );
}
