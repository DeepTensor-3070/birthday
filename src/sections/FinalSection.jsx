import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { burstConfetti } from '../lib/confetti';

function BirthdayCake() {
  return (
    <div style={{ fontSize:'clamp(5rem,15vw,9rem)', lineHeight:1, textAlign:'center', marginBottom:16, filter:'drop-shadow(0 8px 24px rgba(217,148,170,.5))' }}>
      🎂
    </div>
  );
}

function Candle({ delay = 0 }) {
  return (
    <div style={{ display:'inline-flex', flexDirection:'column', alignItems:'center', margin:'0 8px' }}>
      <div
        style={{
          width:6, height:12, borderRadius:'50% 50% 0 0',
          background:'linear-gradient(to top, #FFF176, #FFCC02)',
          animation: `candleFlicker ${0.4 + Math.random() * 0.2}s ease-in-out infinite`,
          animationDelay: `${delay}s`,
          boxShadow:'0 0 8px 3px rgba(255,220,0,.4)',
        }}
      />
      <div style={{ width:10, height:36, background:'linear-gradient(to bottom,#F7DCE5,#D994AA)', borderRadius:'2px 2px 0 0' }} />
    </div>
  );
}

export default function FinalSection() {
  const [celebrated, setCelebrated] = useState(false);

  const handleCelebrate = () => {
    burstConfetti();
    setCelebrated(true);
    setTimeout(() => setCelebrated(false), 4000);
  };

  return (
    <section
      className="relative py-28 overflow-hidden text-center paper-texture"
      style={{ background:'linear-gradient(160deg,#EAE3F2 0%,#F7DCE5 50%,#FFF9F1 100%)' }}
    >
      {/* Floating emojis background */}
      {['💗','✨','🌸','⭐','🎉','🎊','💫','🌷','🎀'].map((e, i) => (
        <div
          key={i}
          style={{
            position:'absolute',
            top:  `${10 + ((i * 67) % 75)}%`,
            left: `${5  + ((i * 83) % 88)}%`,
            fontSize:`${1 + (i % 4) * 0.3}rem`,
            opacity: 0.2,
            pointerEvents:'none',
            animation:`float ${3 + i % 4}s ease-in-out infinite`,
            animationDelay:`${i * 0.4}s`,
          }}
        >{e}</div>
      ))}

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Eyebrow */}
        <motion.p
          className="font-handwritten text-2xl mb-4"
          style={{ color:'#D994AA' }}
          initial={{ opacity:0, y:20 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.6 }}
        >
          AND FINALLY...
        </motion.p>

        {/* Animated candles */}
        <motion.div
          initial={{ opacity:0, scale:.8 }}
          whileInView={{ opacity:1, scale:1 }}
          viewport={{ once:true }}
          transition={{ duration:.6, delay:.2 }}
        >
          <div style={{ display:'flex', justifyContent:'center', alignItems:'flex-end', marginBottom:0 }}>
            {[0, 0.1, 0.2, 0.15, 0.05].map((d,i) => <Candle key={i} delay={d} />)}
          </div>
          <BirthdayCake />
        </motion.div>

        {/* Main heading */}
        <motion.h2
          className="font-serif-display font-bold shimmer-text"
          style={{ fontSize:'clamp(2.4rem,7vw,4.5rem)', marginBottom:16 }}
          initial={{ opacity:0, scale:.85 }}
          whileInView={{ opacity:1, scale:1 }}
          viewport={{ once:true }}
          transition={{ duration:.7, delay:.3 }}
        >
          KEEP SHINING, HIMMO! ✨
        </motion.h2>

        {/* Sub message */}
        <motion.p
          className="font-serif-display"
          style={{ color:'#89566B', fontSize:'clamp(1rem,2.5vw,1.3rem)', marginBottom:40, fontStyle:'italic', opacity:.9 }}
          initial={{ opacity:0 }}
          whileInView={{ opacity:.9 }}
          viewport={{ once:true }}
          transition={{ delay:.5 }}
        >
          May your life always be filled with happiness, laughter<br />
          and people who make you feel special.
        </motion.p>

        {/* Celebration button */}
        <motion.button
          onClick={handleCelebrate}
          className="font-handwritten text-xl px-10 py-4 rounded-full"
          style={{
            background:   'linear-gradient(135deg,#D994AA,#B5A8D0)',
            color:        '#fff',
            border:       'none',
            cursor:       'pointer',
            boxShadow:    '0 6px 24px rgba(217,148,170,.5)',
            letterSpacing:'.02em',
          }}
          whileHover={{ scale:1.07, boxShadow:'0 10px 36px rgba(217,148,170,.65)' }}
          whileTap={{ scale:.96 }}
          initial={{ opacity:0, y:20 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ delay:.6 }}
        >
          CELEBRATE AGAIN! 🎉
        </motion.button>

        {/* Animated celebration message */}
        <AnimatePresence>
          {celebrated && (
            <motion.p
              initial={{ opacity:0, y:10 }}
              animate={{ opacity:1, y:0 }}
              exit={{ opacity:0, y:-10 }}
              className="font-handwritten text-xl mt-6"
              style={{ color:'#D994AA' }}
            >
              🎊 YAY! Happy Birthday again, Himmo! ♡ 🎊
            </motion.p>
          )}
        </AnimatePresence>

        {/* Footer message */}
        <motion.p
          className="font-handwritten mt-16 text-lg"
          style={{ color:'#C4789A', opacity:.7 }}
          initial={{ opacity:0 }}
          whileInView={{ opacity:.7 }}
          viewport={{ once:true }}
          transition={{ delay:.8 }}
        >
          Made with 💗 just for you — not just a website, a little digital world for Himmo ♡
        </motion.p>
      </div>
    </section>
  );
}
