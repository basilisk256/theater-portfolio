import { useState } from 'react';
import CinemaEnvironment from './components/CinemaEnvironment';
import ProjectorScreen from './components/ProjectorScreen';
import FilmMenu from './components/FilmMenu';
import VideoPlayer from './components/VideoPlayer';
import PlaybillModal from './components/PlaybillModal';
import DebugPanel from './components/DebugPanel';
import { useAudio } from './hooks/useAudio';
import { usePageMeta } from './hooks/usePageMeta';
import { trackEvent } from './utils/analytics';

function App() {
  usePageMeta({
    title: null,
    description:
      'Luke Wolsko is a filmmaker and director based in New York. Working across live-action narrative, stop motion animation, broadcast direction, and experimental film.',
  });

  // State
  const [selectedFilm, setSelectedFilm] = useState(null);
  const [modal, setModal] = useState({ isOpen: false, type: null });
  const [debugMode, setDebugMode] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  // Screen calibration config - pixel-matched to white screen inside theatermainbackground_3_22.webp
  const [screenConfig, setScreenConfig] = useState({
    top: 36.2,    // % from top
    left: 32.1,   // % from left
    width: 35.7,  // % width
    height: 36.9, // % height
    skewX: 0,     // degrees
    skewY: 0,     // degrees
    rotateX: 0,   // degrees
    rotateY: 0,   // degrees
    perspective: 1000, // px
  });

  // Audio hook
  const { playSound } = useAudio(audioEnabled);

  // Handlers
  const handleSelectFilm = (film) => {
    playSound('click');
    trackEvent('film_play', { title: film.title, device: 'desktop' });
    setSelectedFilm(film);
  };

  const handleBackToMenu = () => {
    playSound('click');
    setSelectedFilm(null);
  };

  const handleCloseModal = () => {
    playSound('close');
    setModal({ isOpen: false, type: null });
  };

  // Toggle debug mode or audio with keyboard shortcuts
  const handleKeyDown = (e) => {
    if (e.key === 'd' && e.ctrlKey) {
      e.preventDefault();
      setDebugMode((prev) => !prev);
    }
    if (e.key === 'm' && e.ctrlKey) {
      e.preventDefault();
      setAudioEnabled((prev) => !prev);
    }
  };

  return (
    <div
      className="w-screen h-screen outline-none"
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <CinemaEnvironment>
        {/* Main Projector Screen */}
        <ProjectorScreen
          debugMode={debugMode}
          screenConfig={{
            top: `${screenConfig.top}%`,
            left: `${screenConfig.left}%`,
            width: `${screenConfig.width}%`,
            height: `${screenConfig.height}%`,
            skewX: screenConfig.skewX,
            skewY: screenConfig.skewY,
            rotateX: screenConfig.rotateX,
            rotateY: screenConfig.rotateY,
            perspective: screenConfig.perspective,
          }}
        >
          {selectedFilm ? (
            <VideoPlayer
              film={selectedFilm}
              onBack={handleBackToMenu}
            />
          ) : (
            <FilmMenu
              onSelectFilm={handleSelectFilm}
            />
          )}
        </ProjectorScreen>

        {/* Playbill Modal */}
        <PlaybillModal
          isOpen={modal.isOpen}
          onClose={handleCloseModal}
          type={modal.type}
          playSound={playSound}
        />

        {/* Debug Panel */}
        {debugMode && (
          <DebugPanel
            config={screenConfig}
            onConfigChange={setScreenConfig}
            onToggleDebug={() => setDebugMode(false)}
          />
        )}
      </CinemaEnvironment>
    </div>
  );
}

export default App;
