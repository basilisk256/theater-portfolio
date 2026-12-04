import { Link } from 'react-router-dom';
import { useIsMobile } from '../hooks/useIsMobile';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackEvent } from '../utils/analytics';

const films = [
  {
    id: 1,
    title: 'THE JEALOUS BOYFRIEND AND A MAN UNDER THE BED',
    year: '2025',
    role: 'Director',
    thumbnail: '/assets/thumbnails/jealousbf.png',
    videoUrl: 'https://youtu.be/aKyOTh-tpYk',
  },
  {
    id: 2,
    title: 'FISH DELIVERY #95',
    year: '2024',
    role: 'Director',
    thumbnail: '/assets/thumbnails/fishdelivery.jpg',
    videoUrl: 'https://youtu.be/1ASspcJOmys',
  },
  {
    id: 3,
    title: 'FROG AND TOAD THEME',
    year: '2024',
    role: 'Director',
    thumbnail: '/assets/thumbnails/frogandtoad.png',
    videoUrl: 'https://youtu.be/3tG_8cL3CkM',
  },
  {
    id: 4,
    title: 'BATCH 9e',
    year: '2024',
    role: 'Director',
    thumbnail: '/assets/thumbnails/batch9e.jpg',
    videoUrl: 'https://youtu.be/H3ljzv12g5E',
  },
  {
    id: 5,
    title: '1690 PHOTOGRAPHS OF 9/11 IN STOP MOTION',
    year: '2023',
    role: 'Director',
    thumbnail: '/assets/thumbnails/911thumbnail.png',
    videoUrl: 'https://youtu.be/8IJGYRLbktw',
  },
];

// Pixel-locked regions matching mobilemovies.jpg (800 x 1685): 5 equal bands from 15.5% to 91.0%
const clickRegions = [
  { film: films[0], top: 15.5, height: 15.1 },
  { film: films[1], top: 30.6, height: 15.1 },
  { film: films[2], top: 45.7, height: 15.1 },
  { film: films[3], top: 60.8, height: 15.1 },
  { film: films[4], top: 75.9, height: 15.1 },
];

export default function NowShowingPage() {
  usePageMeta({
    title: 'Films',
    description:
      'Films directed by Luke Wolsko including The Jealous Boyfriend and a Man Under the Bed (2025), Fish Delivery #95, Frog and Toad Theme, Batch 9e, and 1690 Photographs of 9/11 in Stop Motion.',
  });

  const isMobile = useIsMobile();
  const mobileAspect = 800 / 1685;

  if (isMobile) {
    return (
      <div className="h-[100dvh] w-screen bg-[#0a0806] flex items-center justify-center overflow-hidden">
        {/* Aspect-ratio locked container so hotspots stay aligned on every phone ratio */}
        <div
          className="relative"
          style={{
            aspectRatio: '800 / 1685',
            height: `min(100dvh, calc(100vw / ${mobileAspect}))`,
            width: `min(100vw, calc(100dvh * ${mobileAspect}))`,
          }}
        >
          <img
            src="/assets/mobilemovies.jpg"
            alt="Movies by Luke Wolsko"
            className="absolute inset-0 w-full h-full object-fill select-none"
          />

          {/* Native anchor links avoid iOS Safari popup blocking */}
          {clickRegions.map(({ film, top, height }) => (
            <a
              key={film.id}
              href={film.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('film_play', { title: film.title, device: 'mobile' })}
              className="absolute left-[5%] right-[5%] z-20 cursor-pointer active:bg-amber-200/20 transition-colors focus-visible:outline-2 focus-visible:outline-[#c4a882]"
              style={{
                top: `${top}%`,
                height: `${height}%`,
              }}
              aria-label={`Watch ${film.title}`}
            />
          ))}

          {/* Back to Site */}
          <Link
            to="/"
            className="absolute left-[5%] right-[5%] bottom-0 h-[8.5%] z-20 cursor-pointer active:bg-amber-200/20 transition-colors"
            aria-label="Back to Theater"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0806] flex items-center justify-center">
      <div className="text-center px-6">
        <p className="text-white/60 mb-4 text-sm tracking-wide">
          Films are screened directly on the main theater projector.
        </p>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 border border-[#c4a882]/50 rounded-sm font-serif tracking-[0.2em] uppercase text-sm text-[#c4a882] hover:bg-[#c4a882]/10 hover:text-white transition-colors"
        >
          Enter Theater →
        </Link>
      </div>
    </div>
  );
}
