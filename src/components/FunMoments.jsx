import { aiImages } from "../config";

const MOMENTS = [
  { emoji: "😊", title: "First Smile", text: "Pehli muskaan — ghar ka pehla tyohaar.", img: aiImages[5].src },
  { emoji: "👣", title: "First Walk", text: "Chhote chhote kadam, badi si himmat.", img: aiImages[3].src },
  { emoji: "😜", title: "Naughty Time", text: "Har corner mein ek nayi sharaarat.", img: aiImages[6].src },
  { emoji: "🌟", title: "Superstar Look", text: "Black suit, golden smile, full royal.", img: aiImages[2].src },
];

export default function FunMoments() {
  return (
    <section className="section fun-section" id="fun">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" >✨ Little Moments</p>
          <h2 className="section-title">Fun Moments</h2>
          <p className="section-sub">Chaar chhoti yaadein jo hamesha yaad rahengi.</p>
        </div>

        <div className="fun-grid">
          {MOMENTS.map((m) => (
            <article className="fun-card" key={m.title}>
              <div className="fun-thumb">
                <img src={m.img} alt="" loading="lazy" />
              </div>
              <span className="fun-emoji" aria-hidden="true">{m.emoji}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
