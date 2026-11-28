import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';

export default function MusicPlayer({ src }) {
  const audioRef        = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted,   setMuted]   = useState(false);
  const [visible, setVisible] = useState(true);
  const [hasAudio, setHasAudio] = useState(!!src);

  // Check if audio actually loads
  useEffect(() => {
    if (!src) { setHasAudio(false); return; }
    setHasAudio(true);
  }, [src]);

  const toggle = () => {
    if (!audioRef.current || !hasAudio) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !muted;
    setMuted(m => !m);
  };

  return (
    <>
      {/* Hidden audio element */}
      {hasAudio && (
        <audio ref={audioRef} src={src} loop preload="metadata"
          onError={() => setHasAudio(false)} />
      )}

      {/* Floating player */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ x:120, opacity:0 }}
            animate={{ x:0, opacity:1 }}
            exit={{ x:120, opacity:0 }}
            transition={{ type:'spring', stiffness:200, damping:22 }}
            style={{
              position:    'fixed',
              bottom:      24,
              right:       20,
              zIndex:      100,
              background:  'rgba(247,220,229,0.95)',
              backdropFilter:'blur(12px)',
              borderRadius: 50,
              padding:     '10px 16px',
              display:     'flex',
              alignItems:  'center',
              gap:         10,
              boxShadow:   '0 4px 20px rgba(137,86,107,.25)',
              border:      '1px solid rgba(217,148,170,.4)',
            }}
          >
            <Music size={16} style={{ color:'#D994AA' }} />

            <span style={{ fontFamily:'Caveat,cursive', fontSize:'.9rem', color:'#89566B', maxWidth:100, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
              {hasAudio ? '🎵 Birthday Vibes' : '🎵 Add music'}
            </span>

            {/* Play/Pause */}
            <button
              onClick={toggle}
              disabled={!hasAudio}
              title={playing ? 'Pause' : 'Play'}
              style={{
                background:  'rgba(217,148,170,.25)',
                border:      'none',
                borderRadius:'50%',
                width:       32, height:32,
                cursor:      hasAudio ? 'pointer' : 'not-allowed',
                display:     'flex',
                alignItems:  'center',
                justifyContent:'center',
                color:       '#89566B',
                opacity:     hasAudio ? 1 : 0.5,
              }}
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
            </button>

            {/* Mute */}
            <button
              onClick={toggleMute}
              disabled={!hasAudio}
              title={muted ? 'Unmute' : 'Mute'}
              style={{
                background:  'transparent',
                border:      'none',
                cursor:      hasAudio ? 'pointer' : 'not-allowed',
                color:       '#89566B',
                display:     'flex', alignItems:'center', justifyContent:'center',
                opacity:     hasAudio ? 1 : 0.5,
                padding:     0,
              }}
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>

            {/* Hide button */}
            <button
              onClick={() => setVisible(false)}
              style={{
                background:  'transparent', border:'none',
                cursor:      'pointer', color:'#C4789A',
                fontSize:    '.75rem', padding:0,
                fontFamily:  'Caveat,cursive',
              }}
              title="Hide player"
            >✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Re-show trigger when hidden */}
      {!visible && (
        <motion.button
          initial={{ scale:0 }}
          animate={{ scale:1 }}
          onClick={() => setVisible(true)}
          style={{
            position:'fixed', bottom:24, right:20, zIndex:100,
            background:'rgba(247,220,229,0.95)', border:'1px solid rgba(217,148,170,.4)',
            borderRadius:'50%', width:44, height:44,
            cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center',
            color:'#D994AA', boxShadow:'0 4px 16px rgba(137,86,107,.2)',
          }}
          title="Show music player"
        >
          <Music size={20} />
        </motion.button>
      )}
    </>
  );
}
