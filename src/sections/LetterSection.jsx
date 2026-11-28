import { motion } from 'framer-motion';
import { useContent } from '../hooks/useContent';

const DEFAULT_LETTER = `Dear Himmo,

Happy Birthday to someone who makes ordinary moments a little more special.

May this year bring you endless happiness, exciting opportunities, unforgettable adventures and countless reasons to smile.

Keep being the same wonderful, funny, dramatic, unpredictable and lovable person you are.

Whether you're being Himmo, Chota Don, Motu, BhabhiJi or our very own Angry Bird — never stop being yourself.

Here's to more laughter, more memories, more inside jokes and many more beautiful moments together.

You deserve all the happiness in the world.

Happiest Birthday, Himmo! ❤️`;

export default function LetterSection() {
  const [letter, setLetter] = useContent('birthday-letter', DEFAULT_LETTER);

  return (
    <section
      id="letter"
      className="relative py-24 overflow-hidden paper-texture"
      style={{ background:'linear-gradient(160deg,#FFF9F1 0%,#F7DCE5 60%,#EAE3F2 100%)' }}
    >
      {/* Corner decorations */}
      <div style={{ position:'absolute', top:40, left:40, fontSize:'2.5rem', opacity:.2 }}>🌸</div>
      <div style={{ position:'absolute', top:40, right:40, fontSize:'2.5rem', opacity:.2 }}>🌸</div>
      <div style={{ position:'absolute', bottom:40, left:40, fontSize:'2rem', opacity:.2 }}>💗</div>
      <div style={{ position:'absolute', bottom:40, right:40, fontSize:'2rem', opacity:.2 }}>💗</div>

      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.7 }}
        >
          <p className="font-handwritten text-xl mb-2" style={{ color:'#D994AA' }}>💌 written with love</p>
          <h2 className="font-serif-display font-bold" style={{ color:'#89566B', fontSize:'clamp(1.8rem,5vw,2.6rem)' }}>
            A Little Letter For You ♡
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity:0, y:40, rotate:-0.5 }}
          whileInView={{ opacity:1, y:0, rotate:-0.5 }}
          viewport={{ once:true }}
          transition={{ duration:.8 }}
          style={{
            background:   '#fffdf8',
            borderRadius: 4,
            padding:      'clamp(28px,5vw,52px)',
            position:     'relative',
            transform:    'rotate(-0.5deg)',
            boxShadow:    '0 8px 32px rgba(137,86,107,.18), 0 20px 48px rgba(137,86,107,.1), 4px 4px 0 rgba(255,255,255,.8)',
          }}
        >
          {/* Paper texture lines */}
          {Array.from({length:12},(_,i) => (
            <div key={i} style={{
              position:'absolute',
              left:0, right:0,
              top: `${90 + i * 32}px`,
              height:1,
              background:'rgba(217,148,170,.12)',
            }} />
          ))}

          {/* Decorative corners */}
          <div style={{ position:'absolute', top:12, left:12, fontSize:'1.2rem', opacity:.5 }}>🌸</div>
          <div style={{ position:'absolute', top:12, right:12, fontSize:'1.2rem', opacity:.5 }}>🌸</div>
          <div style={{ position:'absolute', bottom:60, left:12, fontSize:'1rem', opacity:.4 }}>💗</div>
          <div style={{ position:'absolute', bottom:60, right:12, fontSize:'1rem', opacity:.4 }}>💗</div>

          {/* Tape */}
          <div style={{
            position:'absolute', top:-12, left:'50%', transform:'translateX(-50%) rotate(-1deg)',
            width:90, height:22, borderRadius:3,
            background:'repeating-linear-gradient(90deg,rgba(217,148,170,.5) 0px,rgba(217,148,170,.3) 4px,rgba(234,227,242,.55) 4px,rgba(234,227,242,.35) 8px)',
            opacity:.85,
          }} />

          {/* Letter body */}
          <textarea
            value={letter}
            onChange={e => setLetter(e.target.value)}
            rows={18}
            style={{
              width:        '100%',
              fontFamily:   'Caveat, cursive',
              fontSize:     'clamp(1rem,2.2vw,1.2rem)',
              lineHeight:   2,
              color:        '#6B4255',
              border:       'none',
              background:   'transparent',
              outline:      'none',
              resize:       'none',
              position:     'relative',
              zIndex:       1,
            }}
          />

          {/* Closing */}
          <div style={{ marginTop:16, textAlign:'right', position:'relative', zIndex:1 }}>
            <p className="font-handwritten" style={{ color:'#D994AA', fontSize:'1.3rem', margin:0 }}>
              With lots of love, always ♡
            </p>
            <div style={{ marginTop:4, fontSize:'1.4rem' }}>💗</div>
          </div>
        </motion.div>

        <motion.p
          className="text-center font-handwritten mt-6"
          style={{ color:'#D994AA', fontSize:'.9rem' }}
          initial={{ opacity:0 }}
          whileInView={{ opacity:1 }}
          viewport={{ once:true }}
          transition={{ delay:.5 }}
        >
          ✏️ Click inside the letter to edit it personally
        </motion.p>
      </div>
    </section>
  );
}
