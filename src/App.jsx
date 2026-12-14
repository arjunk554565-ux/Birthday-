import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { config, aiImages } from "./config";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Cake from "./components/Cake";
import Wishes from "./components/Wishes";
import FunMoments from "./components/FunMoments";
import Footer from "./components/Footer";
import Photo from "./components/Photo";
import PhotoUploader from "./components/PhotoUploader";
import { usePhotos } from "./lib/userPhotos";

gsap.registerPlugin(ScrollTrigger);

function useCountdown() {
  const target = useMemo(() => new Date(config.birthday).getTime(), []);
  const calc = () => {
    const diff = Math.max(0, target - Date.now());
    return [
      { label: "Days", value: Math.floor(diff / 86400000) },
      { label: "Hours", value: Math.floor(diff / 3600000) % 24 },
      { label: "Minutes", value: Math.floor(diff / 60000) % 60 },
      { label: "Seconds", value: Math.floor(diff / 1000) % 60 },
    ];
  };
  const [parts, setParts] = useState(calc);
  useEffect(() => {
    const id = window.setInterval(() => setParts(calc()), 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);
  return { parts, done: target - Date.now() <= 0 };
}

export default function App() {
  const rootRef = useRef(null);
  const [lightbox, setLightbox] = useState(-1);
  const { parts, done } = useCountdown();
  const { photos } = usePhotos();

  const items = useMemo(
    () => [
      ...photos.map((src, i) => ({
        src,
        alt: `Photo ${i + 1} of ${config.name}`,
        kind: "photo",
      })),
      ...aiImages.map((img) => ({ ...img, kind: "ai" })),
    ],
    [photos]
  );

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            delay: Number(el.dataset.delay || 0),
          }
        );
      });
    }, rootRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = null;
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  useEffect(() => {
    const lenis = window.__lenis;
    if (lightbox >= 0) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  useEffect(() => {
    if (lightbox < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(-1);
      if (e.key === "ArrowRight") setLightbox((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setLightbox((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, items.length]);

  const current = lightbox >= 0 ? items[lightbox] : null;

  return (
    <div className="site" ref={rootRef}>
      <Hero />
      <Countdown parts={parts} done={done} />
      <About />
      <Gallery items={items} onOpen={setLightbox} />
      <Cake />
      <Wishes />
      <FunMoments />
      <Footer />
      <PhotoUploader />

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={() => setLightbox(-1)}
        >
          <button
            className="lb-close"
            onClick={() => setLightbox(-1)}
            aria-label="Close"
          >
            ✕
          </button>
          <button
            className="lb-nav lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((i) => (i - 1 + items.length) % items.length);
            }}
            aria-label="Previous"
          >
            ‹
          </button>
          <figure className="lb-figure" onClick={(e) => e.stopPropagation()}>
            <Photo src={current.src} alt={current.alt} label={current.alt} eager />
            <figcaption>
              {current.alt} · {lightbox + 1} / {items.length}
            </figcaption>
          </figure>
          <button
            className="lb-nav lb-next"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((i) => (i + 1) % items.length);
            }}
            aria-label="Next"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
