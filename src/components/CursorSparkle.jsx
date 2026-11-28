import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Cursor-following sparkle — desktop only
export default function CursorSparkle() {
  const [isDesktop, setIsDesktop] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });

  useEffect(() => {
    setIsDesktop(window.innerWidth > 768);
    const handler = (e) => { x.set(e.clientX - 12); y.set(e.clientY - 12); };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  if (!isDesktop) return null;

  return (
    <motion.div
      style={{
        position:      'fixed',
        top:           0,
        left:          0,
        x:             sx,
        y:             sy,
        pointerEvents: 'none',
        zIndex:        9998,
        fontSize:      '1.5rem',
        userSelect:    'none',
        mixBlendMode:  'multiply',
      }}
    >
      ✨
    </motion.div>
  );
}
