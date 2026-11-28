import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, Sparkles } from 'lucide-react';
import FloatingElements from '../components/FloatingElements';
import { useImage } from '../hooks/useImage';
import { burstConfetti } from '../lib/confetti';

function WashiTape({ color, angle = -2, top, left, right, width = 70 }) {
  return (
    <div style={{
      position: 'absolute',
      top, left, right,
      width,
      height: 20,
      transform: `rotate(${angle}deg)`,
      background: color,
      borderRadius: 3,
      opacity: 0.8,
      zIndex: 2,
    }} />
  );
}

export default function HeroSection({ onReveal }) {
  const { imageUrl, saveImage, loading } = useImage('hero-main', '/photos/hero.jpeg');
  const inputRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) saveImage(file);
    e.target.value = '';
  };

  const handleSurprise = () => {
    burstConfetti();
    setTimeout(() => {
      const el = document.querySelector('#gallery');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 400);
    if (onReveal) onReveal();
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden paper-texture"
      style={{
        background: 'linear-gradient(160deg, #FFF9F1 0%, #F7DCE5 40%, #EAE3F2 100%)',
        paddingTop: 80,
      }}
    >
      <FloatingElements density={18} />

      {/* Decorative corner ribbons */}
      <div style={{ position:'absolute', top:20, left:20, fontSize:'2rem', opacity:.5 }}>🎀</div>
      <div style={{ position:'absolute', top:20, right:20, fontSize:'2rem', opacity:.5 }}>🎀</div>
      <div style={{ position:'absolute', bottom:30, left:30, fontSize:'1.5rem', opacity:.4 }}>🌸</div>
      <div style={{ position:'absolute', bottom:30, right:30, fontSize:'1.5rem', opacity:.4 }}>✨</div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

        {/* ── Left text block ── */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Eyebrow */}
          <motion.p
            className="font-handwritten text-2xl mb-2"
            style={{ color: '#D994AA' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            ✨ HEY, IT'S YOUR DAY! ✨
          </motion.p>

          {/* Main heading */}
          <motion.h1
            className="font-serif-display font-bold leading-tight mb-4"
            style={{ color: '#89566B', fontSize: 'clamp(2.4rem, 6vw, 4.2rem)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            Happy Birthday,{' '}
            <span className="shimmer-text">HIMMO!</span>{' '}
            <span className="animate-heartbeat inline-block">♡</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="font-handwritten text-xl mb-8"
            style={{ color: '#C4789A' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Another year of being wonderfully <em>YOU.</em>
          </motion.p>

          {/* Decorative sticky notes */}
          <motion.div
            className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
          >
            {['Our favourite human! 💗', 'Main character energy ✨', 'The one & only 🌸'].map((note, i) => (
              <div
                key={i}
                style={{
                  background: ['#FFF9C4','#F7DCE5','#EAE3F2'][i],
                  padding: '8px 14px',
                  borderRadius: 4,
                  fontFamily: 'Caveat, cursive',
                  fontSize: '0.95rem',
                  color: '#89566B',
                  transform: `rotate(${[-2,1.5,-1][i]}deg)`,
                  boxShadow: '2px 3px 8px rgba(137,86,107,.12)',
                }}
              >
                {note}
              </div>
            ))}
          </motion.div>

          {/* CTA button */}
          <motion.button
            onClick={handleSurprise}
            className="font-handwritten text-xl px-8 py-4 rounded-full"
            style={{
              background:   'linear-gradient(135deg, #D994AA, #C4789A)',
              color:        '#fff',
              border:       'none',
              cursor:       'pointer',
              boxShadow:    '0 6px 20px rgba(217,148,170,.45)',
              letterSpacing: '0.02em',
            }}
            whileHover={{ scale: 1.06, boxShadow: '0 10px 30px rgba(217,148,170,.6)' }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            OPEN YOUR BIRTHDAY SURPRISE 🎁
          </motion.button>
        </motion.div>

        {/* ── Right: hero Polaroid ── */}
        <motion.div
          className="flex-shrink-0 relative"
          initial={{ opacity: 0, x: 50, rotate: 4 }}
          animate={{ opacity: 1, x: 0, rotate: 3 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
        >
          {/* Surrounding decoration */}
          <div style={{ position:'absolute', top:-30, left:-20, fontSize:'1.8rem', zIndex:3 }} className="animate-float">💗</div>
          <div style={{ position:'absolute', top:-20, right:-25, fontSize:'1.5rem', zIndex:3 }} className="animate-sparkle">⭐</div>
          <div style={{ position:'absolute', bottom:-10, left:-30, fontSize:'1.6rem', zIndex:3 }} className="animate-float-slow">🌷</div>
          <div style={{ position:'absolute', bottom:20, right:-35, fontSize:'1.4rem', zIndex:3 }} className="animate-float">✨</div>

          {/* Big Polaroid frame */}
          <div
            style={{
              background:    '#fff',
              padding:       '16px 16px 60px',
              borderRadius:  6,
              boxShadow:     '0 8px 24px rgba(137,86,107,.22), 0 20px 48px rgba(137,86,107,.14), 4px 4px 0 rgba(255,255,255,.85)',
              position:      'relative',
              width:         320,
            }}
          >
            {/* Tape strips */}
            <WashiTape
              color="repeating-linear-gradient(90deg,rgba(217,148,170,.5) 0px,rgba(217,148,170,.3) 4px,rgba(234,227,242,.55) 4px,rgba(234,227,242,.35) 8px)"
              top={-13} left="50%" angle={-3}
              width={80}
            />
            <WashiTape
              color="repeating-linear-gradient(90deg,rgba(234,227,242,.55) 0px,rgba(234,227,242,.35) 4px,rgba(217,148,170,.5) 4px,rgba(217,148,170,.3) 8px)"
              top="auto" left={-13} right="auto" angle={-90}
              width={80}
            />

            {/* Photo */}
            <div
              onClick={() => !imageUrl && inputRef.current?.click()}
              style={{
                width:    288,
                minHeight:300,
                maxHeight:380,
                overflow: 'hidden',
                background: loading ? '#f5e8ed' : 'linear-gradient(135deg,#F7DCE5,#EAE3F2)',
                display:  'flex',
                alignItems:'center',
                justifyContent:'center',
                cursor:   imageUrl ? 'default' : 'pointer',
                borderRadius: 2,
                position: 'relative',
              }}
            >
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Himmo"
                  style={{
                    width:'100%',
                    height:'100%',
                    objectFit: 'contain',
                    display:'block',
                    maxHeight: 380,
                  }}
                />
              ) : (
                <div style={{ textAlign:'center', color:'#D994AA', padding:24 }}>
                  <div style={{ fontSize:'4rem', marginBottom:12 }}>📸</div>
                  <Camera size={40} style={{ opacity:.45, margin:'0 auto 10px', display:'block' }} />
                  <p style={{ fontFamily:'Caveat,cursive', fontSize:'1.1rem', margin:0, opacity:.75 }}>
                    Click to upload Himmo's photo ♡
                  </p>
                  <p style={{ fontFamily:'Caveat,cursive', fontSize:'.85rem', margin:'6px 0 0', opacity:.5 }}>
                    JPG · PNG · WebP
                  </p>
                </div>
              )}

              {/* Replace button when image exists */}
              {imageUrl && (
                <button
                  onClick={e => { e.stopPropagation(); inputRef.current?.click(); }}
                  title="Replace photo"
                  style={{
                    position:'absolute', bottom:10, right:10,
                    background:'rgba(255,255,255,.85)',
                    border:'none', borderRadius:20,
                    padding:'4px 10px',
                    fontFamily:'Caveat,cursive', fontSize:'.8rem',
                    color:'#89566B', cursor:'pointer',
                    boxShadow:'0 2px 8px rgba(0,0,0,.12)',
                  }}
                >
                  ✏️ Change
                </button>
              )}
            </div>

            {/* Polaroid caption */}
            <p style={{
              fontFamily:'Caveat,cursive',
              fontSize:'1.15rem',
              color:'#89566B',
              textAlign:'center',
              marginTop:14,
              marginBottom:0,
              fontWeight:600,
            }}>
              The Birthday Star 🌟
            </p>

            {/* Corner stickers */}
            <div style={{ position:'absolute', top:6, left:6, fontSize:'1rem', opacity:.7 }}>🌸</div>
            <div style={{ position:'absolute', top:6, right:6, fontSize:'1rem', opacity:.7 }}>🌸</div>
            <div style={{ position:'absolute', bottom:14, left:8, fontSize:'.9rem', opacity:.6 }}>💗</div>
            <div style={{ position:'absolute', bottom:14, right:8, fontSize:'.9rem', opacity:.6 }}>💗</div>
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            style={{ display:'none' }}
            onChange={handleFile}
          />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        style={{ position:'absolute', bottom:24, left:'50%', transform:'translateX(-50%)', zIndex:10, textAlign:'center' }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration:2, repeat:Infinity }}
      >
        <p style={{ fontFamily:'Caveat,cursive', color:'#D994AA', fontSize:'.9rem', margin:0 }}>scroll down ↓</p>
      </motion.div>
    </section>
  );
}
