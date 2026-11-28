import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, RefreshCw, Trash2 } from 'lucide-react';
import { useContent } from '../hooks/useContent';
import { useImage } from '../hooks/useImage';

const DEFAULT_MEMORIES = [
  {
    title:   'That laugh-until-we-cry moment 😂',
    story:   'You know the one. The kind of laugh that makes your stomach hurt and your eyes water. The kind that becomes a memory you smile about for years.',
    date:    'A day we still laugh about',
    color:   '#FFF0F5',
    border:  '#F5A7C7',
    rot:     -1.5,
  },
  {
    title:   'The legendary chaos ⚡',
    story:   'Because wherever Himmo goes, a story follows. Planned? Absolutely not. Worth it? Every single time.',
    date:    'Honestly, could be any day',
    color:   '#EAE3F2',
    border:  '#B5A8D0',
    rot:     1,
  },
  {
    title:   'Unexpected adventures 🌸',
    story:   '"Let\'s just go for a bit," they said. Hours later, we had memories enough for a whole scrapbook.',
    date:    'The best kind of spontaneous',
    color:   '#FFF0D6',
    border:  '#E8C98A',
    rot:     -1,
  },
  {
    title:   'Random conversations that became memories 💬',
    story:   'Started with nothing, ended with everything. The 2 AM conversations, the random deep thoughts, the inside jokes that nobody else understands.',
    date:    'All the late nights',
    color:   '#F7DCE5',
    border:  '#D994AA',
    rot:     2,
  },
  {
    title:   'When Himmo was just being Himmo 🌟',
    story:   'No context needed. No explanation required. Just the purest, most authentic version of you — and honestly? That\'s the best thing to witness.',
    date:    'Every single day, honestly',
    color:   '#E8F5E9',
    border:  '#A5D6A7',
    rot:     -1.5,
  },
  {
    title:   'That one unforgettable moment 💫',
    story:   'Some moments don\'t need words. They just live in that soft corner of your heart forever — warm, happy, and very Himmo.',
    date:    'A memory worth keeping forever',
    color:   '#F0F4FF',
    border:  '#B0C4F5',
    rot:     1.5,
  },
];

function MemoryCard({ index }) {
  const def = DEFAULT_MEMORIES[index];
  const [title, setTitle] = useContent(`mem-title-${index}`, def.title);
  const [story, setStory] = useContent(`mem-story-${index}`, def.story);
  const [date,  setDate]  = useContent(`mem-date-${index}`,  def.date);
  const { imageUrl, saveImage, removeImage } = useImage(`mem-photo-${index}`);
  const inputRef = useRef();

  const handleFile = e => {
    const f = e.target.files?.[0];
    if (f) saveImage(f);
    e.target.value = '';
  };

  return (
    <motion.div
      initial={{ opacity:0, y:40 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true, margin:'-60px' }}
      transition={{ duration:.6, delay: index * 0.08 }}
      whileHover={{ y:-6, scale:1.015 }}
      style={{
        background:   def.color,
        border:       `2px solid ${def.border}`,
        borderRadius: 12,
        padding:      '24px',
        position:     'relative',
        transform:    `rotate(${def.rot}deg)`,
        boxShadow:    '0 4px 16px rgba(137,86,107,.14), 3px 3px 0 rgba(255,255,255,.75)',
        maxWidth:     380,
        width:        '100%',
      }}
    >
      {/* Tape */}
      <div style={{
        position:'absolute', top:-11, left:'50%', transform:'translateX(-50%) rotate(-2deg)',
        width:65, height:19, borderRadius:3,
        background:'repeating-linear-gradient(90deg,rgba(217,148,170,.5) 0px,rgba(217,148,170,.3) 4px,rgba(234,227,242,.55) 4px,rgba(234,227,242,.35) 8px)',
        opacity:.85,
      }} />

      {/* Title */}
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{
          fontFamily:'Caveat,cursive', fontSize:'1.2rem', fontWeight:700,
          color:'#89566B', border:'none', borderBottom:'1px dashed #D994AA88',
          background:'transparent', width:'100%', outline:'none', marginBottom:10,
        }}
      />

      {/* Story */}
      <textarea
        value={story}
        onChange={e => setStory(e.target.value)}
        rows={4}
        style={{
          fontFamily:'Inter,sans-serif', fontSize:'.88rem',
          color:'#89566B', lineHeight:1.6,
          border:'none', background:'transparent',
          width:'100%', outline:'none', resize:'none',
          marginBottom:10,
        }}
      />

      {/* Optional photo */}
      {imageUrl ? (
        <div style={{ position:'relative', marginBottom:10 }}>
          <img src={imageUrl} alt="" style={{ width:'100%', borderRadius:6, maxHeight:160, objectFit:'cover' }} />
          <div style={{ position:'absolute', top:6, right:6, display:'flex', gap:4 }}>
            <button onClick={() => inputRef.current?.click()}
              style={{ background:'rgba(255,255,255,.85)', border:'none', borderRadius:'50%', width:28, height:28, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'#89566B' }}>
              <RefreshCw size={12} />
            </button>
            <button onClick={removeImage}
              style={{ background:'rgba(255,255,255,.85)', border:'none', borderRadius:'50%', width:28, height:28, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'#c0392b' }}>
              <Trash2 size={12} />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current?.click()}
          style={{
            display:'flex', alignItems:'center', gap:6,
            background:'rgba(255,255,255,.6)', border:`1px dashed ${def.border}`,
            borderRadius:8, padding:'6px 12px', cursor:'pointer',
            fontFamily:'Caveat,cursive', fontSize:'.85rem', color:'#89566B',
            marginBottom:10,
          }}
        >
          <Camera size={14} /> Add a photo
        </button>
      )}

      {/* Date */}
      <input
        value={date}
        onChange={e => setDate(e.target.value)}
        style={{
          fontFamily:'Caveat,cursive', fontSize:'.85rem', color:'#C4789A',
          border:'none', background:'transparent', width:'100%', outline:'none',
          fontStyle:'italic',
        }}
      />

      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp"
        style={{ display:'none' }} onChange={handleFile} />
    </motion.div>
  );
}

export default function StoriesSection() {
  return (
    <section
      id="stories"
      className="relative py-20 overflow-hidden paper-texture"
      style={{ background:'linear-gradient(180deg,#F7DCE5 0%,#FFF9F1 50%,#EAE3F2 100%)' }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.7 }}
        >
          <p className="font-handwritten text-xl mb-2" style={{ color:'#D994AA' }}>📖 our timeline of chaos</p>
          <h2 className="font-serif-display font-bold" style={{ color:'#89566B', fontSize:'clamp(1.8rem,5vw,2.8rem)' }}>
            Remember When...?
          </h2>
          <p className="font-handwritten text-base mt-2" style={{ color:'#C4789A' }}>
            Click any field to edit your own memories ✏️
          </p>
        </motion.div>

        {/* Timeline line (desktop only) */}
        <div
          className="hidden lg:block absolute left-1/2"
          style={{
            width:2, background:'linear-gradient(to bottom,transparent,#D994AA,transparent)',
            top:'15%', bottom:'10%', transform:'translateX(-50%)',
          }}
        />

        <div className="flex flex-wrap justify-center gap-8">
          {DEFAULT_MEMORIES.map((_, i) => (
            <MemoryCard key={i} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
