"use client";
import { useEffect, useRef } from "react";

export type AmbientTheme = "petals" | "gold" | "stars" | "butterflies" | "balloons" | "confetti" | "hearts" | "bubbles" | "glitter";

type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; va: number; ph: number; c: string; life: number; k: number };

const PAL: Record<AmbientTheme, string[]> = {
  petals: ["#F3B9C0", "#EFA3AE", "#F8D2D6", "#E88F9D"],
  gold: ["#F4DE9E", "#E7C373", "#FFF1C9", "#D9AE5A"],
  stars: ["#FFF6D8", "#FFE9A8", "#FFFFFF"],
  butterflies: ["#F2A7C3", "#B9A2E8", "#F6C96B", "#8FC7EC", "#F49A86"],
  balloons: ["#F4A7B9", "#9FC6EE", "#F7D27A", "#B7E0B0", "#C9B2EE"],
  confetti: ["#F28BA8", "#7CC3F0", "#F7CF5D", "#8BD3A1", "#B69CF0", "#F59E6B"],
  hearts: ["#F39AB8", "#8EC1F2", "#F7B8CF", "#A9D1F5"],
  bubbles: ["#FFFFFF", "#DFF3FF", "#FCE8F4"],
  glitter: ["#FFE7A3", "#FFC4DD", "#C9E6FF", "#FFFFFF", "#D9C8FF"],
};
/* Painted petals, cut from real watercolour pictures; drawn instead of plain shapes when they load. */
const PETAL_IMG = ["/fx/petal-1.webp", "/fx/petal-2.webp", "/fx/petal-3.webp", "/fx/petal-4.webp", "/fx/petal-5.webp"];
const COUNT: Record<AmbientTheme, number> = { petals: 16, gold: 26, stars: 24, butterflies: 5, balloons: 6, confetti: 26, hearts: 12, bubbles: 14, glitter: 34 };

/** Gentle living motion inside the card frame: petals, gold dust, stars, butterflies, balloons, confetti or hearts. */
export function Ambient({ theme }: { theme: AmbientTheme }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let W = 0, H = 0, raf = 0, on = false, last = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pal = PAL[theme];
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const make = (fresh: boolean): P => {
      const c = pal[Math.floor(Math.random() * pal.length)];
      switch (theme) {
        case "petals": return { x: rnd(0, W), y: fresh ? rnd(-H, H) : rnd(-60, -10), vx: rnd(-.12, .2), vy: rnd(.28, .55), r: rnd(.02, .034) * W, a: rnd(0, 6.28), va: rnd(-.015, .015), ph: rnd(0, 6.28), c, life: 1, k: Math.floor(rnd(0, 50)) };
        case "gold": return { x: rnd(0, W), y: rnd(0, H), vx: rnd(-.08, .08), vy: rnd(-.25, -.05), r: rnd(.003, .008) * W, a: 0, va: 0, ph: rnd(0, 6.28), c, life: rnd(0, 1), k: 0 };
        case "stars": return { x: rnd(0, W), y: rnd(0, H), vx: 0, vy: 0, r: rnd(.006, .016) * W, a: 0, va: 0, ph: rnd(0, 6.28), c, life: rnd(0, 1), k: 0 };
        case "butterflies": return { x: rnd(.1, .9) * W, y: rnd(.1, .9) * H, vx: rnd(-.5, .5), vy: rnd(-.4, .4), r: rnd(.034, .05) * W, a: 0, va: 0, ph: rnd(0, 6.28), c, life: 1, k: rnd(0, 1000) };
        case "balloons": return { x: rnd(.05, .95) * W, y: fresh ? rnd(.2, 1.3) * H : H + rnd(20, 80), vx: 0, vy: rnd(-.45, -.25), r: rnd(.045, .065) * W, a: 0, va: 0, ph: rnd(0, 6.28), c, life: 1, k: 0 };
        case "confetti": return { x: rnd(0, W), y: fresh ? rnd(-H, H) : rnd(-40, -5), vx: rnd(-.2, .2), vy: rnd(.45, .9), r: rnd(.009, .015) * W, a: rnd(0, 6.28), va: rnd(-.08, .08), ph: rnd(0, 6.28), c, life: 1, k: Math.random() < .5 ? 0 : 1 };
        case "hearts": return { x: rnd(0, W), y: fresh ? rnd(0, H) : H + rnd(10, 40), vx: 0, vy: rnd(-.5, -.25), r: rnd(.014, .024) * W, a: 0, va: 0, ph: rnd(0, 6.28), c, life: 1, k: 0 };
        case "bubbles": return { x: rnd(.04, .96) * W, y: fresh ? rnd(.1, 1.1) * H : H + rnd(10, 60), vx: 0, vy: rnd(-.42, -.18), r: rnd(.012, .036) * W, a: 0, va: 0, ph: rnd(0, 6.28), c, life: 1, k: 0 };
        case "glitter": return { x: rnd(0, W), y: fresh ? rnd(0, H) : rnd(-20, -4), vx: rnd(-.06, .06), vy: rnd(.08, .22), r: rnd(.006, .014) * W, a: 0, va: 0, ph: rnd(0, 6.28), c, life: rnd(0, 1), k: 0 };
      }
    };
    let ps: P[] = [];
    const sprites: HTMLImageElement[] = [];
    if (theme === "petals") PETAL_IMG.forEach(src => { const im = new Image(); im.onload = () => sprites.push(im); im.src = src; });
    const size = () => {
      const r = cv.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ps = Array.from({ length: COUNT[theme] }, () => make(true));
    };
    const heart = (x: number, y: number, s: number) => {
      ctx.beginPath(); ctx.moveTo(x, y + s * .35);
      ctx.bezierCurveTo(x - s, y - s * .35, x - s * .45, y - s, x, y - s * .45);
      ctx.bezierCurveTo(x + s * .45, y - s, x + s, y - s * .35, x, y + s * .35); ctx.fill();
    };
    const sparkle = (x: number, y: number, s: number) => {
      ctx.beginPath(); ctx.moveTo(x, y - s);
      ctx.quadraticCurveTo(x, y, x + s, y); ctx.quadraticCurveTo(x, y, x, y + s);
      ctx.quadraticCurveTo(x, y, x - s, y); ctx.quadraticCurveTo(x, y, x, y - s); ctx.fill();
    };
    const draw = (t: number) => {
      const dt = Math.min(3, (t - last) / 16.7 || 1); last = t;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        p.ph += .02 * dt;
        switch (theme) {
          case "petals": {
            p.x += (p.vx + Math.sin(p.ph) * .35) * dt; p.y += p.vy * dt; p.a += p.va * dt;
            if (p.y > H + 30) ps[i] = make(false);
            if (sprites.length) {
              const im = sprites[p.k % sprites.length], sz = p.r * 2.4, rt = im.height / im.width;
              ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(.6 + .4 * Math.sin(p.ph * 1.3), 1);
              ctx.globalAlpha = .95; ctx.drawImage(im, -sz / 2, -sz * rt / 2, sz, sz * rt); ctx.restore(); break;
            }
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, .55 + .35 * Math.sin(p.ph * 1.7));
            ctx.globalAlpha = .85; ctx.fillStyle = p.c;
            ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .62, 0, 0, 6.283); ctx.fill();
            ctx.globalAlpha = .35; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(-p.r * .25, -p.r * .15, p.r * .45, p.r * .2, .4, 0, 6.283); ctx.fill();
            ctx.restore(); break;
          }
          case "gold": {
            p.x += (p.vx + Math.sin(p.ph) * .12) * dt; p.y += p.vy * dt; p.life += .004 * dt;
            if (p.y < -10 || p.life > 1) { ps[i] = make(false); ps[i].y = H + 5; ps[i].life = 0; }
            const al = Math.sin(Math.min(1, p.life) * Math.PI) * (.55 + .45 * Math.sin(p.ph * 3));
            ctx.globalAlpha = Math.max(0, al); ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = p.r * 4;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0; break;
          }
          case "stars": {
            p.life += .006 * dt;
            if (p.life > 1) { ps[i] = make(false); ps[i].life = 0; }
            ctx.globalAlpha = Math.max(0, Math.sin(p.life * Math.PI)) * .95; ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = p.r * 2.5;
            sparkle(p.x, p.y, p.r * (.7 + .3 * Math.sin(p.ph * 4))); ctx.shadowBlur = 0; break;
          }
          case "butterflies": {
            // wander, steer back inside the frame
            p.k += dt;
            const ang = Math.sin(p.k * .013 + p.ph) * 1.6 + Math.cos(p.k * .007) * 1.1;
            p.vx += Math.cos(ang) * .03 * dt; p.vy += Math.sin(ang) * .03 * dt;
            const m = .12;
            if (p.x < W * m) p.vx += .05 * dt; if (p.x > W * (1 - m)) p.vx -= .05 * dt;
            if (p.y < H * m) p.vy += .05 * dt; if (p.y > H * (1 - m)) p.vy -= .05 * dt;
            const sp = Math.hypot(p.vx, p.vy), mx = .9; if (sp > mx) { p.vx *= mx / sp; p.vy *= mx / sp; }
            p.x += p.vx * dt; p.y += p.vy * dt;
            const flap = .25 + .75 * Math.abs(Math.sin(p.k * .28 + p.ph));
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.atan2(p.vy, p.vx) + Math.PI / 2);
            ctx.globalAlpha = .92; ctx.fillStyle = p.c;
            for (const sd of [-1, 1]) {
              ctx.save(); ctx.scale(sd * flap, 1);
              ctx.beginPath(); ctx.ellipse(p.r * .55, -p.r * .25, p.r * .62, p.r * .42, -.5, 0, 6.283); ctx.fill();
              ctx.beginPath(); ctx.ellipse(p.r * .42, p.r * .38, p.r * .4, p.r * .3, .6, 0, 6.283); ctx.fill();
              ctx.globalAlpha = .45; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(p.r * .6, -p.r * .3, p.r * .22, p.r * .14, -.5, 0, 6.283); ctx.fill();
              ctx.globalAlpha = .92; ctx.fillStyle = p.c; ctx.restore();
            }
            ctx.fillStyle = "#4A3A33"; ctx.beginPath(); ctx.ellipse(0, 0, p.r * .09, p.r * .5, 0, 0, 6.283); ctx.fill();
            ctx.restore(); break;
          }
          case "balloons": {
            p.y += p.vy * dt; p.x += Math.sin(p.ph) * .25 * dt;
            if (p.y < -p.r * 4) ps[i] = make(false);
            ctx.globalAlpha = .82;
            ctx.strokeStyle = "rgba(90,80,80,.45)"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y + p.r * 1.2); ctx.quadraticCurveTo(p.x + Math.sin(p.ph * 2) * p.r * .5, p.y + p.r * 2.2, p.x, p.y + p.r * 3.2); ctx.stroke();
            const g = ctx.createRadialGradient(p.x - p.r * .35, p.y - p.r * .45, p.r * .1, p.x, p.y, p.r * 1.2);
            g.addColorStop(0, "#fff"); g.addColorStop(.25, p.c); g.addColorStop(1, p.c);
            ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * .86, p.r * 1.08, 0, 0, 6.283); ctx.fill();
            ctx.fillStyle = p.c; ctx.beginPath(); ctx.moveTo(p.x - p.r * .14, p.y + p.r * 1.16); ctx.lineTo(p.x + p.r * .14, p.y + p.r * 1.16); ctx.lineTo(p.x, p.y + p.r * 1.0); ctx.fill();
            break;
          }
          case "confetti": {
            p.x += (p.vx + Math.sin(p.ph) * .3) * dt; p.y += p.vy * dt; p.a += p.va * dt;
            if (p.y > H + 20) ps[i] = make(false);
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(Math.cos(p.ph * 3), 1);
            ctx.globalAlpha = .85; ctx.fillStyle = p.c;
            if (p.k) ctx.fillRect(-p.r, -p.r * .45, p.r * 2, p.r * .9); else { ctx.beginPath(); ctx.arc(0, 0, p.r * .6, 0, 6.283); ctx.fill(); }
            ctx.restore(); break;
          }
          case "bubbles": {
            p.y += p.vy * dt; p.x += Math.sin(p.ph * 1.4) * .22 * dt;
            if (p.y < -p.r * 2) ps[i] = make(false);
            const fade = Math.min(1, p.y / (H * .25));
            const g = ctx.createRadialGradient(p.x - p.r * .3, p.y - p.r * .35, p.r * .1, p.x, p.y, p.r);
            g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(.7, "rgba(220,240,255,.12)"); g.addColorStop(1, "rgba(255,255,255,.35)");
            ctx.globalAlpha = .9 * fade; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
            ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = Math.max(1, p.r * .07); ctx.stroke();
            ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.ellipse(p.x - p.r * .38, p.y - p.r * .42, p.r * .22, p.r * .12, -.6, 0, 6.283); ctx.fill();
            break;
          }
          case "glitter": {
            p.x += (p.vx + Math.sin(p.ph) * .08) * dt; p.y += p.vy * dt; p.life += .005 * dt;
            if (p.y > H + 10 || p.life > 1) { ps[i] = make(false); ps[i].life = 0; ps[i].y = rnd(0, H * .8); }
            ctx.globalAlpha = Math.max(0, Math.sin(p.life * Math.PI)) * (.6 + .4 * Math.sin(p.ph * 5)); ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = p.r * 3;
            sparkle(p.x, p.y, p.r * (.75 + .35 * Math.sin(p.ph * 4))); ctx.shadowBlur = 0; break;
          }
          case "hearts": {
            p.y += p.vy * dt; p.x += Math.sin(p.ph) * .3 * dt;
            if (p.y < -20) ps[i] = make(false);
            ctx.globalAlpha = Math.min(1, (H - p.y) / (H * .25)) * Math.min(1, p.y / (H * .2)) * .8; ctx.fillStyle = p.c;
            heart(p.x, p.y, p.r); break;
          }
        }
      }
      ctx.globalAlpha = 1;
      if (on) raf = requestAnimationFrame(draw);
    };
    const start = () => { if (!on) { on = true; last = performance.now(); raf = requestAnimationFrame(draw); } };
    const stop = () => { on = false; cancelAnimationFrame(raf); };
    size();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()), { threshold: .05 });
    io.observe(cv);
    const ro = new ResizeObserver(() => size());
    ro.observe(cv);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", vis);
    return () => { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, [theme]);
  return <canvas ref={ref} className="art-ambient" aria-hidden />;
}

/** Picks the motion that suits a design from its category and artwork name. */
export function themeFor(style: string | undefined, image: string, dark?: boolean): AmbientTheme {
  const s = image.toLowerCase();
  if (/butterfl/.test(s)) return "butterflies";
  if (/fairy|garden|meadow|bloom|blossom|spring/.test(s) && (style === "kids" || style === "gender" || style === "aqiqah")) return "butterflies";
  if (/space|astro|rocket|galax|planet|moon|night|star|celestial|dream|lullaby/.test(s)) return "stars";
  if (/ramadan|eid|lantern|crescent|milad|mosque|hajj|umrah|quran|islam|noor/.test(s)) return "gold";
  if (style === "kids") return /balloon|party|circus|carnival|cake|candy|sweet/.test(s) ? "balloons" : "confetti";
  if (style === "gender") return "hearts";
  if (style === "aqiqah" || style === "islamic") return dark ? "stars" : "gold";
  if (style === "anniv" || style === "adult") return dark ? "gold" : "petals";
  return dark ? "gold" : "petals";
}
