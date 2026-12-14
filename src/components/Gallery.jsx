import { aiImages } from "../config";
import Photo from "./Photo";

export default function Gallery({ items, onOpen }) {
  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" >📸 Memory Lane</p>
          <h2 className="section-title">Photo Gallery</h2>
          <p className="section-sub">
            Teen pyaari photos aur dus royal AI memories — sab ek jagah.
          </p>
        </div>

        <div className="masonry">
          {items.map((item, i) => (
            <button
              key={item.src + i}
              className="gallery-item"
              onClick={() => onOpen(i)}
              aria-label={`Open ${item.alt}`}
              style={{ "--d": `${(i % 6) * 0.06}s` }}
            >
              {item.kind === "photo" ? (
                <Photo src={item.src} alt={item.alt} label={`Photo ${i + 1}`} />
              ) : (
                <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
              )}
              <span className="gallery-tag">
                {item.kind === "photo" ? "Our Hero" : "Royal Memory"}
              </span>
            </button>
          ))}
        </div>

        <p className="gallery-foot">
          <img src={aiImages[5].src} alt="" aria-hidden="true" />
          Every picture is a little piece of our happiness.
        </p>
      </div>
    </section>
  );
}
