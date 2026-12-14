import { config, aiImages } from "../config";
import Photo from "./Photo";
import Crown from "./Crown";
import { goTo } from "../lib/scroll";
import { usePhotos } from "../lib/userPhotos";

export default function Hero() {
  const { photos } = usePhotos();
  const dateLabel = new Date(config.birthday).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="hero" id="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="confetti-rain" aria-hidden="true">
        {Array.from({ length: 26 }).map((_, i) => (
          <i key={i} style={{ "--i": i }} />
        ))}
      </div>

      <div className="balloons hero-balloons" aria-hidden="true">
        {[
          { left: "3%", size: 62, color: "#FFC107", delay: 0, dur: 15 },
          { left: "12%", size: 40, color: "#7FC8F8", delay: 3, dur: 18 },
          { left: "21%", size: 52, color: "#111111", delay: 6, dur: 16 },
          { left: "43%", size: 34, color: "#FFE08A", delay: 1.4, dur: 20 },
          { left: "61%", size: 58, color: "#FFC107", delay: 4.6, dur: 14 },
          { left: "73%", size: 44, color: "#7FC8F8", delay: 2.1, dur: 17 },
          { left: "84%", size: 54, color: "#111111", delay: 5.6, dur: 15.5 },
          { left: "93%", size: 38, color: "#FFD966", delay: 0.7, dur: 19 },
        ].map((b, i) => (
          <span
            key={i}
            className="balloon"
            style={{
              left: b.left,
              width: b.size,
              height: b.size * 1.22,
              background: b.color,
              animationDelay: `-${b.delay}s`,
              animationDuration: `${b.dur}s`,
            }}
          >
            <span className="balloon-string" />
          </span>
        ))}
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <Crown className="hero-crown" />
          <p className="eyebrow">A Royal Little Celebration</p>
          <h1 className="hero-title">
            <span className="h1-line">Happy Birthday</span>
            <span className="h1-name">{config.name}</span>
          </h1>
          <p className="hero-sub">Our Little Superstar</p>
          <p className="hero-meta">
            {config.age} · {dateLabel}
          </p>
          <div className="hero-btns">
            <a
              className="btn btn-gold btn-lg"
              href="#cake"
              onClick={(e) => {
                e.preventDefault();
                goTo("#cake");
              }}
            >
              Cake Katenge 🎂
            </a>
            <a
              className="btn btn-outline btn-lg"
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                goTo("#gallery");
              }}
            >
              Gallery Dekho 📸
            </a>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-ring" aria-hidden="true" />
          <div className="hero-photo">
            <Photo
              src={photos[0]}
              alt={`Main photo of ${config.name}`}
              label="Main Photo"
              eager
            />
          </div>
          <span className="hero-badge" aria-hidden="true">👑</span>
          <span className="hero-spark hero-spark-a" aria-hidden="true">✦</span>
          <span className="hero-spark hero-spark-b" aria-hidden="true">✦</span>
        </div>
      </div>

      <a
        className="scroll-cue"
        href="#countdown"
        onClick={(e) => {
          e.preventDefault();
          goTo("#countdown");
        }}
        aria-label="Scroll to countdown"
      >
        <span />
      </a>
      <span className="hero-deco" aria-hidden="true">
        <img src={aiImages[3].src} alt="" />
      </span>
    </header>
  );
}
