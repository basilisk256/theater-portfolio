import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import { trackEvent } from '../utils/analytics';

// Desktop hotspots pixel-matched to the 4 painted signs/plaques in theatermainbackground_3_22.webp (5504 x 3072)
const navItems = [
  {
    label: 'BIOGRAPHY',
    path: '/biography',
    top: '25.5%',
    left: '9.2%',
    width: '12%',
    height: '9.5%',
    skewY: 14,
  },
  {
    label: 'POSTERS',
    path: '/posters',
    top: '26%',
    right: '10.5%',
    width: '10.5%',
    height: '9%',
    skewY: -12,
  },
  {
    label: 'EXPERIMENTS',
    path: '/experiments',
    top: '67.5%',
    left: '14%',
    width: '11.8%',
    height: '14.5%',
    skewY: -3,
  },
  {
    label: 'CONTACT',
    path: '/contact',
    top: '67.5%',
    right: '14.8%',
    width: '11.5%',
    height: '14.5%',
    skewY: 3,
  },
];

// Mobile menu hotspots - locked to exact painted letter bands in phonebg3_22.webp (1920 x 4145)
const mobileMenuHotspots = [
  { label: 'MOVIES', path: '/now-showing', top: '39.0%', height: '8.5%' },
  { label: 'POSTERS', path: '/posters', top: '48.8%', height: '8.2%' },
  { label: 'EXPERIMENTS', path: '/experiments', top: '57.3%', height: '8.0%' },
  { label: 'BIOGRAPHY', path: '/biography', top: '65.7%', height: '8.0%' },
  { label: 'CONTACT', path: '/contact', top: '74.8%', height: '8.5%' },
];

function SignHotspot({ label, path, top, left, right, width, height, skewY }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={path}
      aria-label={label}
      title={label}
      onClick={() => trackEvent('nav_click', { destination: label, device: 'desktop' })}
      className="group absolute z-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#c4a882]"
      style={{
        top,
        width,
        height,
        ...(left ? { left } : { right }),
        transform: `skewY(${skewY}deg)`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle ambient theater glow at idle so visitors know the wall signs are interactive */}
      <motion.div
        className="absolute inset-0 rounded-sm pointer-events-none"
        animate={{
          opacity: isHovered ? 0.95 : [0.16, 0.34, 0.16],
        }}
        transition={
          isHovered
            ? { duration: 0.25 }
            : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
        }
        style={{
          backgroundColor: isHovered ? 'rgb(0, 128, 255)' : 'rgba(215, 175, 110, 0.55)',
          filter: isHovered
            ? 'blur(20px) brightness(1.5) saturate(1.5)'
            : 'blur(16px)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Subtle gold hairline frame on hover for crisp click clarity */}
      <div
        className="absolute inset-0 rounded-sm pointer-events-none transition-all duration-300"
        style={{
          border: isHovered ? '1px solid rgba(196, 168, 130, 0.45)' : '1px solid transparent',
          boxShadow: isHovered ? 'inset 0 0 18px rgba(196, 168, 130, 0.2)' : 'none',
        }}
      />
    </Link>
  );
}

export default function CinemaEnvironment({ children }) {
  const isMobile = useIsMobile();

  // Desktop image aspect ratio: 5504 x 3072
  const desktopAspect = 5504 / 3072;
  // Mobile image aspect ratio: 1920 x 4145
  const mobileAspect = 1920 / 4145;

  // Mobile layout - Theater Marquee locked to exact image aspect ratio so hotspots never drift
  if (isMobile) {
    return (
      <div className="h-[100dvh] w-screen relative overflow-hidden bg-[#070605] flex items-center justify-center">
        <div
          className="relative"
          style={{
            aspectRatio: '1920 / 4145',
            height: `min(100dvh, calc(100vw / ${mobileAspect}))`,
            width: `min(100vw, calc(100dvh * ${mobileAspect}))`,
          }}
        >
          <img
            src="/assets/phonebg3_22.webp"
            alt="Luke Wolsko — Theater Marquee Navigation"
            className="absolute inset-0 w-full h-full object-fill select-none"
          />

          {/* Pixel-locked hotspots over the marquee buttons */}
          {mobileMenuHotspots.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              aria-label={item.label}
              onClick={() => trackEvent('nav_click', { destination: item.label, device: 'mobile' })}
              className="absolute left-[7%] right-[7%] z-20 rounded transition-colors duration-150 active:bg-amber-300/25 focus-visible:outline-2 focus-visible:outline-[#c4a882]"
              style={{
                top: item.top,
                height: item.height,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Desktop layout
  return (
    <div className="relative w-full h-full overflow-auto bg-[#0a0806] flex items-center justify-center">
      {/* Aspect ratio container - scales to fill viewport while locking all hotspots */}
      <div
        className="relative flex-shrink-0"
        style={{
          width: '100%',
          height: '100%',
          minWidth: `calc(100vh * ${desktopAspect})`,
          minHeight: `calc(100vw / ${desktopAspect})`,
          aspectRatio: '5504 / 3072',
        }}
      >
        {/* Background Theater Image */}
        <img
          src="/assets/theatermainbackground_3_22.webp"
          alt="Luke Wolsko Theater"
          className="absolute inset-0 w-full h-full select-none"
        />

        {/* Navigation Sign Hotspots */}
        {navItems.map((item) => (
          <SignHotspot key={item.label} {...item} />
        ))}

        {/* Content Layer - projector screen sits inside this */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          <div className="w-full h-full pointer-events-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
