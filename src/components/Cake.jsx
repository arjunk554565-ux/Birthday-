import { useRef, useState } from "react";
import gsap from "gsap";
import { aiImages } from "../config";
import { burst } from "../lib/confetti";

const COLORS = ["#FFC107", "#7FC8F8", "#FFE08A", "#111111", "#FFD966"];

export default function Cake() {
  const layerRef = useRef(null);
  const [wished, setWished] = useState(false);

  function blowCandles(e) {
    const r = e.currentTarget.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 170);
    burst(window.innerWidth * 0.2, window.innerHeight * 0.4, 60);
    burst(window.innerWidth * 0.8, window.innerHeight * 0.35, 60);
    setWished(true);

    const layer = layerRef.current;
    if (!layer) return;
    for (let i = 0; i < 14; i++) {
      const b = document.createElement("span");
      const size = 30 + Math.random() * 34;
      b.className = "rise-balloon";
      b.style.width = `${size}px`;
      b.style.height = `${size * 1.2}px`;
      b.style.left = `${5 + Math.random() * 90}%`;
      b.style.background = COLORS[i % COLORS.length];
      layer.appendChild(b);
      gsap.fromTo(
        b,
        { y: 0, opacity: 0, scale: 0.6 },
        {
          y: -window.innerHeight * 1.2,
          opacity: 1,
          scale: 1,
          x: (Math.random() - 0.5) * 170,
          rotation: (Math.random() - 0.5) * 40,
          duration: 4.6 + Math.random() * 3,
          delay: Math.random() * 0.5,
          ease: "power1.out",
        }
      );
      gsap.to(b, {
        opacity: 0,
        duration: 1.1,
        delay: 4.4 + Math.random() * 2,
        onComplete: () => b.remove(),
      });
    }

    window.setTimeout(() => setWished(false), 6000);
  }

  return (
    <section className="section cake-section" id="cake">
      <div className="cake-glow" aria-hidden="true" />
      <div className="rise-layer" ref={layerRef} aria-hidden="true" />
      <div className="container cake-grid">
        <div className="cake-copy">
          <p className="eyebrow eyebrow-light">🎂 The Sweetest Moment</p>
          <h2 className="section-title light">Cake Cutting Time</h2>
          <p className="section-sub light">
            Sab log taiyaar ho jao. Candles par phoonk maaro aur wish karo — confetti aur
            balloons ready hain!
          </p>

          <ul className="cake-list">
            <li><span>🕯️</span> Three little candles, one big wish</li>
            <li><span>🎊</span> Confetti blast on tap</li>
            <li><span>🎈</span> Balloons for the little king</li>
          </ul>

          <button className="btn btn-gold btn-lg btn-cake" onClick={blowCandles}>
            Blow The Candles
          </button>
          <p className={`cake-wish ${wished ? "is-on" : ""}`} aria-live="polite">
            🎉 Wish granted! Happy Birthday, little superstar!
          </p>
        </div>

        <div className="cake-photo-wrap">
          <div className="cake-photo">
            <img src={aiImages[0].src} alt="Royal black and gold birthday cake" loading="lazy" />
          </div>
          <span className="cake-ribbon">Made with love</span>
        </div>
      </div>
    </section>
  );
}
