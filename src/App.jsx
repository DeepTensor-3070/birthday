import Navigation      from './components/Navigation';
import HeroSection     from './sections/HeroSection';
import GallerySection  from './sections/GallerySection';
import NicknamesSection from './sections/NicknamesSection';
import StoriesSection  from './sections/StoriesSection';
import LetterSection   from './sections/LetterSection';
import FinalSection    from './sections/FinalSection';
import MusicPlayer     from './components/MusicPlayer';
import CursorSparkle   from './components/CursorSparkle';

// 🎵 To add background music, place an audio file in /public/music.mp3
// and set MUSIC_SRC below. Leave empty string to disable.
const MUSIC_SRC = '';  // e.g. '/music.mp3'

export default function App() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      <CursorSparkle />
      <Navigation />
      <main>
        <HeroSection />
        <GallerySection />
        <NicknamesSection />
        <StoriesSection />
        <LetterSection />
        <FinalSection />
      </main>
      <MusicPlayer src={MUSIC_SRC} />
    </div>
  );
}
