import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Camera, RefreshCw, Trash2 } from 'lucide-react';
import { useImage } from '../hooks/useImage';
import { useContent } from '../hooks/useContent';

const DEFAULT_PHOTOS = [
  '/photos/gallery-1.png',
  '/photos/gallery-2.jpeg',
  '/photos/gallery-3.jpeg',
  '/photos/gallery-4.jpeg',
  '/photos/gallery-5.jpeg',
  '/photos/gallery-6.jpeg',
  '/photos/gallery-7.jpeg',
  '/photos/gallery-8.jpeg',
  '/photos/gallery-9.jpeg',
  '/photos/gallery-10.jpeg',
  '/photos/gallery-11.jpeg',
  '/photos/gallery-12.jpeg',
  '/photos/gallery-13.jpeg',
  '/photos/gallery-14.jpeg',
  '/photos/gallery-15.png',
];

const DEFAULT_CAPTIONS = [
  'The birthday star',
  'Favourite chaos',
  'Core memory',
  'Main character moment',
  'The smile we love',
  'Unforgettable',
  'Certified madness',
  'Pure happiness',
  'Little adventures',
  'Golden memories',
  'Just being Himmo',
  'The dramatic one',
  'Best moments',
  'Forever iconic',
  'A picture worth keeping',
];

const ROTATIONS   = [-3, 2, -1.5, 3, -2, 1, -3.5, 2.5, -1, 2, -2.5, 1.5, -1, 3, -2];
const GRADIENTS   = [
  'linear-gradient(135deg,#F7DCE5,#EAE3F2)',
  'linear-gradient(135deg,#EAE3F2,#FFF0F5)',
  'linear-gradient(135deg,#FFF0F5,#F7DCE5)',
  'linear-gradient(135deg,#F7DCE5,#D994AA22)',
  'linear-gradient(135deg,#EAE3F2,#D994AA22)',
];
const SIZES = [
  { w: 180, h: 160 }, { w: 200, h: 190 }, { w: 170, h: 180 },
  { w: 210, h: 170 }, { w: 180, h: 200 }, { w: 190, h: 165 },
  { w: 200, h: 185 }, { w: 175, h: 175 }, { w: 185, h: 195 },
  { w: 205, h: 170 }, { w: 180, h: 190 }, { w: 195, h: 180 },
  { w: 170, h: 200 }, { w: 190, h: 175 }, { w: 200, h: 165 },
];

function GalleryCard({ index, onOpen }) {
  const id = `gallery-photo-${index}`;
  const [caption, setCaption] = useContent(`gallery-caption-${index}`, DEFAULT_CAPTIONS[index]);
  const { imageUrl, saveImage, removeImage } = useImage(id, DEFAULT_PHOTOS[index]);
  const inputRef = useRef();
  const dim = SIZES[index];
  const rot = ROTATIONS[index];

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (f) saveImage(f);
    e.target.value = '';
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: 0, y: -8, zIndex: 10 }}
      transition={{ type:'spring', stiffness:240, damping:18 }}
      style={{
        display:       'inline-flex',
        flexDirection: 'column',
        alignItems:    'center',
        background:    '#fff',
        padding:       '10px 10px 38px',
        borderRadius:  4,
        transform:     `rotate(${rot}deg)`,
        boxShadow:     '0 4px 12px rgba(137,86,107,.18), 0 10px 24px rgba(137,86,107,.1), 2px 2px 0 rgba(255,255,255,.85)',
        cursor:        'pointer',
        position:      'relative',
        margin:        8,
      }}
      onClick={() => imageUrl && onOpen(index)}
    >
      {/* Tape */}
      <div style={{
        position:'absolute', top:-10, left:'50%', transform:'translateX(-50%) rotate(-1deg)',
        width:55, height:18, borderRadius:3,
        background:'repeating-linear-gradient(90deg,rgba(217,148,170,.5) 0px,rgba(217,148,170,.3) 4px,rgba(234,227,242,.55) 4px,rgba(234,227,242,.35) 8px)',
        opacity:.85,
      }} />

      {/* Photo */}
      <div
        style={{
          width:dim.w, height:dim.h,
          overflow:'hidden',
          background: imageUrl ? 'transparent' : GRADIENTS[index % GRADIENTS.length],
          display:'flex', alignItems:'center', justifyContent:'center',
          borderRadius:2, position:'relative',
        }}
        onClick={e => { if (!imageUrl) { e.stopPropagation(); inputRef.current?.click(); } }}
      >
        {imageUrl ? (
          <img src={imageUrl} alt={caption} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
        ) : (
          <div style={{ textAlign:'center', color:'#D994AA' }}>
            <Camera size={28} style={{ opacity:.4, display:'block', margin:'0 auto 6px' }} />
            <p style={{ fontFamily:'Caveat,cursive', fontSize:'.8rem', margin:0, opacity:.6 }}>Add photo</p>
          </div>
        )}

        {/* Hover controls */}
        {imageUrl && (
          <div
            style={{
              position:'absolute', inset:0,
              background:'rgba(137,86,107,0)',
              display:'flex', alignItems:'center', justifyContent:'center', gap:6,
              opacity:0, transition:'opacity .2s, background .2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity=1; e.currentTarget.style.background='rgba(137,86,107,.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity=0; e.currentTarget.style.background='rgba(137,86,107,0)'; }}
          >
            <button onClick={e=>{e.stopPropagation();inputRef.current?.click();}} title="Replace"
              style={{background:'#fff',border:'none',borderRadius:'50%',width:32,height:32,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#89566B'}}>
              <RefreshCw size={14} />
            </button>
            <button onClick={e=>{e.stopPropagation();removeImage();}} title="Remove"
              style={{background:'#fff',border:'none',borderRadius:'50%',width:32,height:32,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#c0392b'}}>
              <Trash2 size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Caption */}
      <input
        value={caption}
        onChange={e => setCaption(e.target.value)}
        onClick={e => e.stopPropagation()}
        style={{
          fontFamily:'Caveat,cursive', fontSize:'.88rem', color:'#89566B',
          border:'none', borderBottom:'1px dashed #D994AA88',
          background:'transparent', textAlign:'center',
          width:'90%', outline:'none', marginTop:8,
        }}
      />

      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp"
        style={{ display:'none' }} onChange={handleFile} />
    </motion.div>
  );
}

export default function GallerySection() {
  const [lightbox, setLightbox] = useState(null); // index

  const DEFAULT_CAPTIONS_LOCAL = DEFAULT_CAPTIONS;

  const openLightbox = (i) => setLightbox(i);
  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox(l => (l - 1 + 15) % 15);
  const next = () => setLightbox(l => (l + 1) % 15);

  return (
    <section
      id="gallery"
      className="relative py-20 overflow-hidden paper-texture"
      style={{ background:'linear-gradient(180deg,#FFF9F1 0%,#F7DCE5 50%,#FFF9F1 100%)' }}
    >
      {/* Torn edge */}
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:40,
        background:'#FFF9F1',
        clipPath:'polygon(0% 100%,2% 30%,5% 90%,8% 20%,11% 80%,14% 10%,17% 70%,20% 0%,23% 60%,26% 15%,29% 75%,32% 5%,35% 65%,38% 20%,41% 80%,44% 10%,47% 70%,50% 0%,53% 60%,56% 15%,59% 75%,62% 5%,65% 65%,68% 20%,71% 80%,74% 10%,77% 70%,80% 0%,83% 60%,86% 15%,89% 75%,92% 5%,95% 65%,98% 20%,100% 50%,100% 100%)',
      }} />

      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity:0, y:30 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:.7 }}
        >
          <p className="font-handwritten text-xl mb-2" style={{ color:'#D994AA' }}>📸 a little collection of us</p>
          <h2 className="font-serif-display font-bold mb-3" style={{ color:'#89566B', fontSize:'clamp(2rem,5vw,3rem)' }}>
            Our Little Memories ♡
          </h2>
          <p className="font-handwritten text-lg" style={{ color:'#C4789A' }}>
            Click any photo to view it • hover to edit • click empty frames to upload
          </p>
        </motion.div>

        {/* Masonry-ish grid */}
        <div style={{
          display:'flex', flexWrap:'wrap',
          justifyContent:'center', gap:4,
        }}>
          {Array.from({ length:15 }, (_, i) => (
            <motion.div
              key={i}
              initial={{ opacity:0, y:40 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true, margin:'-50px' }}
              transition={{ duration:.5, delay: i * 0.05 }}
            >
              <GalleryCard index={i} onOpen={openLightbox} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <LightboxView
            index={lightbox}
            onClose={closeLightbox}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function LightboxView({ index, onClose, onPrev, onNext }) {
  const id = `gallery-photo-${index}`;
  const [caption] = useContent(`gallery-caption-${index}`, DEFAULT_CAPTIONS[index]);
  const { imageUrl } = useImage(id, DEFAULT_PHOTOS[index]);

  return (
    <motion.div
      initial={{ opacity:0 }}
      animate={{ opacity:1 }}
      exit={{ opacity:0 }}
      style={{
        position:'fixed', inset:0, zIndex:200,
        background:'rgba(137,86,107,.85)',
        backdropFilter:'blur(8px)',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale:.85, opacity:0 }}
        animate={{ scale:1, opacity:1 }}
        exit={{ scale:.85, opacity:0 }}
        transition={{ type:'spring', stiffness:220, damping:22 }}
        style={{
          background:'#fff',
          padding:'16px 16px 50px',
          borderRadius:6,
          maxWidth:'90vw',
          maxHeight:'85vh',
          position:'relative',
          boxShadow:'0 20px 60px rgba(0,0,0,.35)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={caption}
            style={{ maxWidth:'80vw', maxHeight:'65vh', objectFit:'contain', display:'block' }}
          />
        ) : (
          <div style={{
            width:300, height:260,
            background:'linear-gradient(135deg,#F7DCE5,#EAE3F2)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:'Caveat,cursive', color:'#D994AA', fontSize:'1.2rem',
          }}>
            No photo uploaded yet
          </div>
        )}

        <p style={{ fontFamily:'Caveat,cursive', color:'#89566B', textAlign:'center', marginTop:12, fontSize:'1.1rem' }}>
          {caption}
        </p>

        {/* Controls */}
        <button onClick={onClose}
          style={{ position:'absolute', top:10, right:10, background:'rgba(137,86,107,.12)', border:'none', borderRadius:'50%', width:36, height:36, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'#89566B' }}>
          <X size={18} />
        </button>
        <button onClick={onPrev}
          style={{ position:'absolute', left:-20, top:'50%', transform:'translateY(-50%)', background:'#fff', border:'none', borderRadius:'50%', width:44, height:44, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'#89566B', boxShadow:'0 2px 12px rgba(137,86,107,.25)' }}>
          <ChevronLeft size={22} />
        </button>
        <button onClick={onNext}
          style={{ position:'absolute', right:-20, top:'50%', transform:'translateY(-50%)', background:'#fff', border:'none', borderRadius:'50%', width:44, height:44, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'#89566B', boxShadow:'0 2px 12px rgba(137,86,107,.25)' }}>
          <ChevronRight size={22} />
        </button>

        <p style={{ position:'absolute', bottom:16, right:16, fontFamily:'Caveat,cursive', color:'#D994AA', fontSize:'.85rem', margin:0 }}>
          {index + 1} / 15
        </p>
      </motion.div>
    </motion.div>
  );
}
