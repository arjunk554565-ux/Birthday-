import { useEffect, useState } from "react";
import { burst } from "../lib/confetti";

const BASE_WISHES = [
  { name: "Mummy", emoji: "🥰", text: "Meri jaan, tumhari hansi se hi ghar roshan hai. Happy birthday, beta!" },
  { name: "Papa", emoji: "🤗", text: "Mera chhota sher, bada ho ke duniya jeet le. Papa hamesha saath hai." },
  { name: "Bhaiya", emoji: "😎", text: "Mere chhote bhai, tum ho toh har din party hai. Stay cute forever!" },
  { name: "Didi", emoji: "💖", text: "Mera little superstar, tumhari sharaaratein sabse pyaari hain." },
  { name: "Dada-Dadi", emoji: "👑", text: "Humare ghar ka raja, lambi umar ho aur khushiyan hazaar." },
  { name: "Friends", emoji: "🎉", text: "Cake, balloons aur masti — chalo aaj full on party karte hain!" },
];

const KEY = "royal-birthday-wishes";

export default function Wishes() {
  const [custom, setCustom] = useState([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) setCustom(saved);
    } catch {
      /* ignore bad data */
    }
  }, []);

  function addWish(e) {
    e.preventDefault();
    const n = name.trim() || "Guest";
    const t = text.trim();
    if (!t) return;
    const next = [...custom, { name: n, emoji: "🌟", text: t, mine: true }];
    setCustom(next);
    setName("");
    setText("");
    burst(window.innerWidth / 2, window.innerHeight * 0.6, 90);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage may be blocked */
    }
  }

  return (
    <section className="section wishes-section" id="wishes">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" >💌 With Love</p>
          <h2 className="section-title">Wishes Wall</h2>
          <p className="section-sub">Ghar walon aur doston ki taraf se chhoti chhoti duaein.</p>
        </div>

        <div className="wishes-grid">
          {[...BASE_WISHES, ...custom].map((w, i) => (
            <article className={`wish-card ${w.mine ? "wish-mine" : ""}`} key={`${w.name}-${i}`}>
              <span className="wish-emoji" aria-hidden="true">{w.emoji}</span>
              <h3>{w.name}</h3>
              <p>{w.text}</p>
              <span className="wish-heart" aria-hidden="true">❤️</span>
            </article>
          ))}
        </div>

        <form className="wish-form" onSubmit={addWish}>
          <h3 className="wish-form-title">Apni Wish Likho</h3>
          <div className="wish-fields">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aapka naam"
              aria-label="Your name"
              maxLength={24}
            />
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Apni pyaari wish likho..."
              aria-label="Your wish"
              maxLength={120}
            />
            <button className="btn btn-gold" type="submit">
              Wish Bhejo 💛
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
