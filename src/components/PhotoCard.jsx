// Reusable photo upload/display Polaroid card
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Camera, X, RefreshCw } from 'lucide-react';
import { useImage } from '../hooks/useImage';

const PLACEHOLDER_GRADIENT = [
  'linear-gradient(135deg, #F7DCE5 0%, #EAE3F2 100%)',
  'linear-gradient(135deg, #EAE3F2 0%, #F7DCE5 100%)',
  'linear-gradient(135deg, #FFF0F5 0%, #F7DCE5 100%)',
  'linear-gradient(135deg, #F7DCE5 0%, #D994AA22 100%)',
];

export default function PhotoCard({
  id,
  caption        = '',
  rotation       = 0,
  size           = 'md',   // 'sm' | 'md' | 'lg'
  isHero         = false,
  placeholderIdx = 0,
  onCaptionChange,
  editCaption    = false,
}) {
  const { imageUrl, saveImage, removeImage, loading } = useImage(id);
  const inputRef = useRef();

  const accept = 'image/jpeg,image/png,image/webp';

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) saveImage(file);
    e.target.value = '';
  };

  const triggerUpload = () => inputRef.current?.click();

  const sizeMap = {
    sm:   { card: 160, photo: 128 },
    md:   { card: 200, photo: 160 },
    lg:   { card: 260, photo: 210 },
    hero: { card: 340, photo: 280 },
  };
  const dim = isHero ? sizeMap.hero : sizeMap[size] ?? sizeMap.md;

  return (
    <motion.div
      whileHover={!isHero ? { scale: 1.04, rotate: 0, y: -6 } : {}}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      style={{
        display:       'inline-flex',
        flexDirection: 'column',
        alignItems:    'center',
        background:    '#fff',
        padding:       isHero ? '16px 16px 48px' : '10px 10px 36px',
        borderRadius:  '4px',
        transform:     `rotate(${rotation}deg)`,
        position:      'relative',
        width:         dim.card + 20,
        boxShadow:     '0 4px 12px rgba(137,86,107,.18), 0 12px 28px rgba(137,86,107,.12), 3px 3px 0 rgba(255,255,255,.85)',
        cursor:        'pointer',
      }}
      onClick={imageUrl ? undefined : triggerUpload}
    >
      {/* Washi tape top */}
      <div
        style={{
          position:  'absolute',
          top:       -11,
          left:      '50%',
          transform: 'translateX(-50%) rotate(-2deg)',
          width:     60,
          height:    20,
          borderRadius: 3,
          background: 'repeating-linear-gradient(90deg,rgba(217,148,170,.5) 0px,rgba(217,148,170,.3) 4px,rgba(234,227,242,.55) 4px,rgba(234,227,242,.35) 8px)',
          opacity:   0.9,
        }}
      />

      {/* Photo area */}
      <div
        style={{
          width:    dim.card,
          height:   dim.photo,
          overflow: 'hidden',
          background: loading ? '#f5e8ed' : (imageUrl ? 'transparent' : PLACEHOLDER_GRADIENT[placeholderIdx % 4]),
          display:  'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          borderRadius: 2,
        }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={caption}
            style={{
              width:    '100%',
              height:   '100%',
              objectFit: isHero ? 'contain' : 'cover',
              display:  'block',
            }}
          />
        ) : (
          <div style={{ textAlign: 'center', color: '#D994AA', padding: 8 }}>
            <Camera size={isHero ? 48 : 32} style={{ opacity: 0.5, margin: '0 auto 8px' }} />
            <p style={{ fontFamily: 'Caveat, cursive', fontSize: isHero ? '1.1rem' : '0.85rem', margin: 0, opacity: 0.7 }}>
              {isHero ? 'Upload Himmo\'s photo ♡' : 'Add photo'}
            </p>
          </div>
        )}

        {/* Upload overlay controls */}
        {imageUrl && (
          <div
            style={{
              position: 'absolute', inset: 0,
              background: 'rgba(137,86,107,.0)',
              display:   'flex',
              alignItems:'center',
              justifyContent:'center',
              gap: 8,
              opacity: 0,
              transition: 'opacity .2s, background .2s',
            }}
            className="photo-overlay"
            onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.background = 'rgba(137,86,107,.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = 0; e.currentTarget.style.background = 'rgba(137,86,107,.0)'; }}
          >
            <button
              onClick={e => { e.stopPropagation(); triggerUpload(); }}
              title="Replace photo"
              style={{ background: '#fff', border: 'none', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#89566B' }}
            ><RefreshCw size={16} /></button>
            <button
              onClick={e => { e.stopPropagation(); removeImage(); }}
              title="Remove photo"
              style={{ background: '#fff', border: 'none', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c0392b' }}
            ><X size={16} /></button>
          </div>
        )}
      </div>

      {/* Caption */}
      <div style={{ marginTop: 10, width: '100%', textAlign: 'center' }}>
        {editCaption && onCaptionChange ? (
          <input
            value={caption}
            onChange={e => onCaptionChange(e.target.value)}
            onClick={e => e.stopPropagation()}
            style={{
              fontFamily: 'Caveat, cursive',
              fontSize:   isHero ? '1.05rem' : '0.85rem',
              color:      '#89566B',
              border:     'none',
              borderBottom: '1px dashed #D994AA',
              background: 'transparent',
              textAlign:  'center',
              width:      '90%',
              outline:    'none',
            }}
          />
        ) : (
          <p
            style={{
              fontFamily: 'Caveat, cursive',
              fontSize:   isHero ? '1.1rem' : '0.9rem',
              color:      '#89566B',
              margin:     0,
              lineHeight: 1.3,
            }}
          >
            {caption}
          </p>
        )}
      </div>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        style={{ display: 'none' }}
        onChange={handleFile}
      />
    </motion.div>
  );
}
