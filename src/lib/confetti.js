let canvas = null;
let ctx = null;
let particles = [];
let raf = null;
let dpr = 1;

const COLORS = [
  "#FFC107",
  "#FFD966",
  "#F0B400",
  "#FFE9A8",
  "#7FC8F8",
  "#FF9EB5",
  "#FFFFFF",
  "#111111",
];

function makeCanvas() {
  if (canvas && document.body.contains(canvas)) return;
  canvas = document.createElement("canvas");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998";
  document.body.appendChild(canvas);
  ctx = canvas.getContext("2d");
  resize();
  window.addEventListener("resize", resize);
}

function resize() {
  if (!canvas) return;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function loop() {
  if (!ctx) return;
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  const next = [];
  for (const p of particles) {
    p.vy += 0.12;
    p.vx *= 0.995;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life -= 1;
    if (p.y < window.innerHeight + 60 && p.life > 0) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.min(1, p.life / 45);
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
      next.push(p);
    }
  }
  particles = next;
  if (particles.length) {
    raf = requestAnimationFrame(loop);
  } else {
    cancelAnimationFrame(raf);
    raf = null;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

export function burst(x, y, amount = 130) {
  makeCanvas();
  const cx = x ?? window.innerWidth / 2;
  const cy = y ?? window.innerHeight * 0.45;
  for (let i = 0; i < amount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 13;
    particles.push({
      x: cx + (Math.random() - 0.5) * 40,
      y: cy + (Math.random() - 0.5) * 40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 7,
      w: 5 + Math.random() * 8,
      h: 8 + Math.random() * 10,
      color: COLORS[(Math.random() * COLORS.length) | 0],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      life: 150 + Math.random() * 80,
      round: Math.random() > 0.7,
    });
  }
  if (!raf) raf = requestAnimationFrame(loop);
}
