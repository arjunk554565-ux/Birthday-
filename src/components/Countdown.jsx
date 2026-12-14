import { config } from "../config";

export default function Countdown({ parts, done }) {
  const dateLabel = new Date(config.birthday).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="section countdown-section" id="countdown">
      <div className="container">
        <div className="countdown-panel" data-reveal>
          <span className="countdown-corner countdown-corner-tl" aria-hidden="true" />
          <span className="countdown-corner countdown-corner-br" aria-hidden="true" />
          <p className="eyebrow eyebrow-light">⏳ The Big Day</p>
          <h2 className="section-title light">
            {done ? "Party Time Is Here!" : "Countdown To The Cake"}
          </h2>
          <p className="section-sub light">
            {dateLabel} · {config.age}
          </p>

          <div className="countdown-grid" aria-live="polite">
            {parts.map((p) => (
              <div className="time-tile" key={p.label}>
                <span className="time-value">{String(p.value).padStart(2, "0")}</span>
                <span className="time-label">{p.label}</span>
              </div>
            ))}
          </div>
          <p className="countdown-note">Every second brings more cake 🎂</p>
        </div>
      </div>
    </section>
  );
}
