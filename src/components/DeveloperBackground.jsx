import { useEffect, useRef } from 'react';

const CONFIG = {
  gridSize: 48,
  signalCount: 13,
  cursorRadius: 200,
  colors: [
    '34, 211, 238',  // cyan-400
    '99, 102, 241',  // indigo-500
    '168, 85, 247',  // purple-500
    '52, 211, 153',  // emerald-400
  ],
};

const DIRS = [
  { dx: 1, dy: 0 },
  { dx: -1, dy: 0 },
  { dx: 0, dy: 1 },
  { dx: 0, dy: -1 },
];

export function DeveloperBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let cols = 0;
    let rows = 0;

    const mouse = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      active: false,
    };
    const ripples = [];
    const turnFlashes = [];
    let signals = [];

    const snap = (val) => Math.round(val / CONFIG.gridSize) * CONFIG.gridSize;

    const createSignal = (originX, originY, forcedDir) => {
      const gx =
        originX ?? Math.floor(Math.random() * Math.max(cols, 1)) * CONFIG.gridSize;
      const gy =
        originY ?? Math.floor(Math.random() * Math.max(rows, 1)) * CONFIG.gridSize;
      const dir = forcedDir ?? DIRS[Math.floor(Math.random() * DIRS.length)];

      return {
        points: [
          { x: gx, y: gy },
          { x: gx, y: gy },
        ],
        dx: dir.dx,
        dy: dir.dy,
        speed: 0.85 + Math.random() * 0.65,
        maxLength: 120 + Math.random() * 110,
        distSinceTurn: 0,
        life: 420 + Math.random() * 340,
        color: CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)],
      };
    };

    const trimTrail = (points, maxLength) => {
      let remaining = maxLength;
      for (let i = points.length - 1; i > 0; i -= 1) {
        const a = points[i];
        const b = points[i - 1];
        const segLen = Math.hypot(a.x - b.x, a.y - b.y);

        if (segLen >= remaining) {
          const ratio = remaining / (segLen || 1);
          points[i - 1] = {
            x: a.x + (b.x - a.x) * ratio,
            y: a.y + (b.y - a.y) * ratio,
          };
          points.splice(0, i - 1);
          return;
        }
        remaining -= segLen;
      }
    };

    const updateSignal = (sig, emitFlash = true) => {
      const head = sig.points[sig.points.length - 1];
      let move = sig.speed;
      sig.life -= 1;

      while (move > 0) {
        const toNext = CONFIG.gridSize - sig.distSinceTurn;
        if (move < toNext) {
          head.x += sig.dx * move;
          head.y += sig.dy * move;
          sig.distSinceTurn += move;
          move = 0;
        } else {
          head.x = snap(head.x + sig.dx * toNext);
          head.y = snap(head.y + sig.dy * toNext);
          move -= toNext;
          sig.distSinceTurn = 0;

          if (Math.random() < 0.35) {
            const turnLeft = Math.random() < 0.5;
            const nextDx = turnLeft ? -sig.dy : sig.dy;
            const nextDy = turnLeft ? sig.dx : -sig.dx;
            sig.dx = nextDx;
            sig.dy = nextDy;
            sig.points.push({ x: head.x, y: head.y });

            if (emitFlash && turnFlashes.length < 24) {
              turnFlashes.push({
                x: head.x,
                y: head.y,
                color: sig.color,
                alpha: 0.42,
                radius: 1.8,
              });
            }
          }
        }
      }

      trimTrail(sig.points, sig.maxLength);

      const outOfBounds =
        head.x < -sig.maxLength ||
        head.x > width + sig.maxLength ||
        head.y < -sig.maxLength ||
        head.y > height + sig.maxLength;

      return sig.life > 0 && !outOfBounds;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / CONFIG.gridSize) + 1;
      rows = Math.ceil(height / CONFIG.gridSize) + 1;

      const count =
        width < 768 ? Math.ceil(CONFIG.signalCount * 0.6) : CONFIG.signalCount;
      signals = Array.from({ length: count }, () => {
        const sig = createSignal();
        for (let step = 0; step < 55; step += 1) {
          updateSignal(sig, false);
        }
        return sig;
      });
    };

    const drawGridAndField = () => {
      const g = CONFIG.gridSize;

      // Subtle architectural grid lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += g) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += g) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Gentle cursor spotlight glow
      if (mouse.active) {
        const spot = ctx.createRadialGradient(
          mouse.smoothX,
          mouse.smoothY,
          0,
          mouse.smoothX,
          mouse.smoothY,
          CONFIG.cursorRadius * 1.3
        );
        spot.addColorStop(0, 'rgba(34, 211, 238, 0.065)');
        spot.addColorStop(0.5, 'rgba(99, 102, 241, 0.035)');
        spot.addColorStop(1, 'rgba(6, 8, 15, 0)');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      // Interactive intersection nodes
      for (let c = 0; c <= cols; c += 1) {
        const gx = c * g;
        for (let r = 0; r <= rows; r += 1) {
          const gy = r * g;

          let boost = 0;
          let offsetX = 0;
          let offsetY = 0;
          let tint = '99, 102, 241';

          if (mouse.active) {
            const dx = gx - mouse.smoothX;
            const dy = gy - mouse.smoothY;
            const dist = Math.hypot(dx, dy);

            if (dist < CONFIG.cursorRadius) {
              const p = 1 - dist / CONFIG.cursorRadius;
              const eased = p * p;
              boost = Math.max(boost, eased);
              const push = eased * 4.5;
              const inv = dist || 1;
              offsetX = (dx / inv) * push;
              offsetY = (dy / inv) * push;
              tint = p > 0.5 ? '34, 211, 238' : '129, 140, 248';
            }
          }

          for (let k = 0; k < ripples.length; k += 1) {
            const rp = ripples[k];
            const dist = Math.hypot(gx - rp.x, gy - rp.y);
            const band = Math.abs(dist - rp.r);
            if (band < 40) {
              const wave = (1 - band / 40) * rp.alpha;
              if (wave > boost) {
                boost = wave;
                tint = '52, 211, 153';
              }
            }
          }

          if (boost > 0.03) {
            const px = gx + offsetX;
            const py = gy + offsetY;

            if (boost > 0.35) {
              ctx.strokeStyle = `rgba(${tint}, ${boost * 0.26})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(px - 4.5, py);
              ctx.lineTo(px + 4.5, py);
              ctx.moveTo(px, py - 4.5);
              ctx.lineTo(px, py + 4.5);
              ctx.stroke();
            }

            ctx.fillStyle = `rgba(${tint}, ${0.18 + boost * 0.46})`;
            ctx.beginPath();
            ctx.arc(px, py, 1.1 + boost * 1.5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
            ctx.fillRect(gx - 0.65, gy - 0.65, 1.3, 1.3);
          }
        }
      }
    };

    const drawSignalsAndFlashes = () => {
      // Soft corner turn flashes
      for (let i = turnFlashes.length - 1; i >= 0; i -= 1) {
        const fl = turnFlashes[i];
        fl.radius += 0.28;
        fl.alpha *= 0.93;

        if (fl.alpha < 0.02) {
          turnFlashes.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(${fl.color}, ${fl.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, fl.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Calm data-bus signal packets
      for (let i = signals.length - 1; i >= 0; i -= 1) {
        const sig = signals[i];
        const alive = updateSignal(sig, true);

        if (!alive) {
          signals[i] = createSignal();
          continue;
        }

        const pts = sig.points;
        const tail = pts[0];
        const head = pts[pts.length - 1];
        const fade = Math.min(1, sig.life / 60);

        if (pts.length >= 2 && Math.hypot(head.x - tail.x, head.y - tail.y) > 1) {
          const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          grad.addColorStop(0, `rgba(${sig.color}, 0)`);
          grad.addColorStop(0.6, `rgba(${sig.color}, ${0.22 * fade})`);
          grad.addColorStop(1, `rgba(${sig.color}, ${0.55 * fade})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let j = 1; j < pts.length; j += 1) {
            ctx.lineTo(pts[j].x, pts[j].y);
          }
          ctx.stroke();

          // Soft core head + muted halo
          ctx.fillStyle = `rgba(240, 249, 255, ${0.55 * fade})`;
          ctx.beginPath();
          ctx.arc(head.x, head.y, 1.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(${sig.color}, ${0.18 * fade})`;
          ctx.beginPath();
          ctx.arc(head.x, head.y, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        mouse.smoothX += (mouse.x - mouse.smoothX) * 0.1;
        mouse.smoothY += (mouse.y - mouse.smoothY) * 0.1;
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        ripples[i].r += 3.2;
        ripples[i].alpha *= 0.965;
        if (ripples[i].alpha < 0.02 || ripples[i].r > 360) {
          ripples.splice(i, 1);
        }
      }

      drawGridAndField();
      drawSignalsAndFlashes();

      animId = window.requestAnimationFrame(render);
    };

    const handleMouseMove = (e) => {
      if (!mouse.active) {
        mouse.smoothX = e.clientX;
        mouse.smoothY = e.clientY;
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleClick = (e) => {
      const sx = snap(e.clientX);
      const sy = snap(e.clientY);

      ripples.push({ x: sx, y: sy, r: 0, alpha: 0.55 });

      const pair = Math.random() < 0.5 ? [DIRS[0], DIRS[2]] : [DIRS[1], DIRS[3]];
      pair.forEach((dir) => {
        if (signals.length < 20) {
          signals.push(createSignal(sx, sy, dir));
        }
      });
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animId);
      } else {
        animId = window.requestAnimationFrame(render);
      }
    };

    resize();
    animId = window.requestAnimationFrame(render);

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        backgroundColor: '#06080f',
      }}
    >
      {/* Muted Indigo / Cyan Ambient Glows */}
      <div
        style={{
          position: 'absolute',
          top: '-10rem',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '54rem',
          height: '32rem',
          borderRadius: '9999px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.11), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-10rem',
          right: '-4rem',
          width: '38rem',
          height: '30rem',
          borderRadius: '9999px',
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.08), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Signal-Bus & Magnetic Grid Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
      />

      {/* Edge Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 85% 75% at 50% 45%, transparent 50%, rgba(6, 8, 15, 0.78) 100%)',
        }}
      />
    </div>
  );
}

export default DeveloperBackground;