/**
 * burstConfetti() — lightweight canvas confetti with hearts, circles & rects.
 * Skips animation when prefers-reduced-motion is set.
 */
export function burstConfetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const COLORS = ['#F7DCE5','#D994AA','#EAE3F2','#C4789A','#FFD6E7','#FFDEE9','#89566B','#FFF0F5','#F5A7C7'];
  const SHAPES = ['rect','circle','heart'];
  const COUNT  = 140;
  const DURATION = 3200; // ms

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const particles = Array.from({ length: COUNT }, () => ({
    x:        Math.random() * canvas.width,
    y:        Math.random() * canvas.height * 0.5 - canvas.height * 0.1,
    vx:       (Math.random() - 0.5) * 6,
    vy:       Math.random() * -8 - 2,
    rot:      Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.2,
    size:     Math.random() * 10 + 6,
    color:    COLORS[Math.floor(Math.random() * COLORS.length)],
    shape:    SHAPES[Math.floor(Math.random() * SHAPES.length)],
    opacity:  1,
  }));

  const drawHeart = (ctx, x, y, size) => {
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4);
    ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size * 0.75, x, y + size);
    ctx.bezierCurveTo(x, y + size * 0.75, x + size / 2, y + size / 2, x + size / 2, y + size / 4);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4);
    ctx.closePath();
    ctx.fill();
  };

  const start = performance.now();

  const tick = (now) => {
    const elapsed = now - start;
    const progress = elapsed / DURATION;
    if (progress >= 1) {
      canvas.remove();
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.vy += 0.28; // gravity
      p.x  += p.vx;
      p.y  += p.vy;
      p.rot += p.rotSpeed;
      p.opacity = progress < 0.7 ? 1 : 1 - (progress - 0.7) / 0.3;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.fillStyle   = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawHeart(ctx, -p.size / 2, -p.size / 2, p.size);
      }
      ctx.restore();
    });

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}
