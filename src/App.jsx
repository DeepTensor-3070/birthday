import Navigation      from './components/Navigation';
import HeroSection     from './sections/HeroSection';
import GallerySection  from './sections/GallerySection';
import NicknamesSection from './sections/NicknamesSection';
import StoriesSection  from './sections/StoriesSection';
import LetterSection   from './sections/LetterSection';
import FinalSection    from './sections/FinalSection';
import CursorSparkle   from './components/CursorSparkle';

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
    </div>
  );
}
