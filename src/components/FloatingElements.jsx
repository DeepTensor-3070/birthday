import { motion, useReducedMotion } from 'framer-motion';

const EMOJIS = ['💗','✨','🌸','⭐','🌷','💫','🎀','🌺','💕','⭐'];

export default function FloatingElements({ density = 16 }) {
  const reduced = useReducedMotion();

  const elements = Array.from({ length: density }, (_, i) => ({
    id:       i,
    emoji:    EMOJIS[i % EMOJIS.length],
    top:      `${Math.round(5 + ((i * 61) % 85))}%`,
    left:     `${Math.round(3 + ((i * 73) % 91))}%`,
    duration: 3 + (i % 4),
    delay:    (i * 0.3) % 3,
    size:     0.75 + (i % 5) * 0.1,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ zIndex: 0 }}>
      {elements.map(el => (
        <motion.span
          key={el.id}
          style={{
            position: 'absolute',
            top:      el.top,
            left:     el.left,
            fontSize: `${el.size}rem`,
            opacity:  reduced ? 0.35 : 0.65,
            userSelect: 'none',
          }}
          animate={reduced ? {} : {
            y:       [0, -18, 0],
            rotate:  [0, 8, -5, 0],
            opacity: [0.5, 0.85, 0.5],
          }}
          transition={{
            duration: el.duration,
            repeat:   Infinity,
            delay:    el.delay,
            ease:     'easeInOut',
          }}
        >
          {el.emoji}
        </motion.span>
      ))}
    </div>
  );
}
