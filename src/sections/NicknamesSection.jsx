import { motion } from 'framer-motion';

const NICKNAMES = [
  {
    name:    'Himmo',
    emoji:   '🌸',
    desc:    'The original. The legend. The one who started it all.',
    bg:      '#F7DCE5',
    border:  '#D994AA',
    sticker: '👑',
    rot:     -1.5,
  },
  {
    name:    'Chota Don',
    emoji:   '😎',
    desc:    'Small name, unlimited attitude. Boss mode: always on.',
    bg:      '#EAE3F2',
    border:  '#B5A8D0',
    sticker: '🕶️',
    rot:     2,
  },
  {
    name:    'Motu',
    emoji:   '🐻',
    desc:    'The certified cutie. Soft on the outside, chaotic inside.',
    bg:      '#FFF0D6',
    border:  '#E8C98A',
    sticker: '🍰',
    rot:     -2,
  },
  {
    name:    'BhabhiJi',
    emoji:   '💅',
    desc:    'An identity that needs no introduction. Period.',
    bg:      '#FFE4EE',
    border:  '#F5A7C7',
    sticker: '✨',
    rot:     1.5,
  },
  {
    name:    'Angry Bird',
    emoji:   '🐦',
    desc:    'Warning: mood swings detected. Handle with love (and snacks).',
    bg:      '#E8F5E9',
    border:  '#A5D6A7',
    sticker: '⚡',
    rot:     -1,
  },
];

export default function NicknamesSection() {
  return (
    <section
      id="nicknames"
      className="relative py-20 overflow-hidden"
      style={{ background:'linear-gradient(160deg,#FFF9F1 0%,#EAE3F2 60%,#F7DCE5 100%)' }}
    >
      {/* Background doodles */}
      <div style={{ position:'absolute', top:20, left:20, fontSize:'2rem', opacity:.15 }}>🌸🌸🌸</div>
      <div style={{ position:'absolute', bottom:20, right:20, fontSize:'2rem', opacity:.15 }}>✨✨✨</div>

      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.7 }}
        >
          <p className="font-handwritten text-xl mb-2" style={{ color:'#D994AA' }}>
            🎭 many faces, one person
          </p>
          <h2 className="font-serif-display font-bold" style={{ color:'#89566B', fontSize:'clamp(1.8rem,5vw,2.8rem)' }}>
            One Person, Many Identities!
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {NICKNAMES.map((n, i) => (
            <motion.div
              key={n.name}
              initial={{ opacity:0, y:40, rotate: n.rot }}
              whileInView={{ opacity:1, y:0, rotate: n.rot }}
              viewport={{ once:true }}
              transition={{ duration:.55, delay: i * 0.1 }}
              whileHover={{ scale:1.07, rotate:0, y:-8 }}
              style={{
                background:   n.bg,
                border:       `2px solid ${n.border}`,
                borderRadius: 12,
                padding:      '24px 20px',
                width:        clamp(200, 230),
                textAlign:    'center',
                position:     'relative',
                boxShadow:    '0 4px 16px rgba(137,86,107,.14), 2px 2px 0 rgba(255,255,255,.8)',
                cursor:       'default',
              }}
            >
              {/* Sticker badge */}
              <div style={{
                position:'absolute', top:-12, right:-12,
                fontSize:'1.6rem', lineHeight:1,
                filter:'drop-shadow(0 2px 4px rgba(0,0,0,.12))',
              }}>
                {n.sticker}
              </div>

              {/* Main emoji */}
              <div style={{ fontSize:'2.8rem', marginBottom:10, lineHeight:1 }}>{n.emoji}</div>

              {/* Name */}
              <h3 className="font-handwritten font-bold" style={{ color:'#89566B', fontSize:'1.5rem', margin:'0 0 8px' }}>
                {n.name}
              </h3>

              {/* Description */}
              <p style={{ fontFamily:'Inter,sans-serif', fontSize:'.82rem', color:'#89566B', opacity:.8, margin:0, lineHeight:1.5 }}>
                {n.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function clamp(min, max) {
  return `clamp(${min}px, 22vw, ${max}px)`;
}
