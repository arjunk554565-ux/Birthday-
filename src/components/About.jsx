import { config, aiImages } from "../config";
import Photo from "./Photo";
import { usePhotos } from "../lib/userPhotos";

const BADGES = [
  { emoji: "🧸", label: "Cute" },
  { emoji: "😜", label: "Naughty" },
  { emoji: "⭐", label: "Superstar" },
];

export default function About() {
  const { photos } = usePhotos();

  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-photo-wrap">
          <div className="about-photo">
            <Photo
              src={photos[1] ?? photos[0]}
              alt={`Second photo of ${config.name}`}
              label="Photo 2"
            />
          </div>
          <span className="about-sticker">
            <img src={aiImages[2].src} alt="" />
            <b>Royal</b>
          </span>
        </div>

        <div className="about-copy">
          <p className="eyebrow" >🎈 Our Little Hero</p>
          <h2 className="section-title">About Our Hero</h2>
          <p className="about-lead">
            Aaj humare ghar ka sabse cute hero ka birthday hai. Chhoti si muskaan, badi si
            masti — yeh chhota sa raja pure ghar ki jaan hai.
          </p>
          <p className="about-text">
            Har subah ek nayi sharaarat, har sham ek nayi hansi. Aaj is little superstar ke
            liye cake, balloons aur dher saara pyaar — kyunki aaj hamara hero ek saal aur
            bada ho gaya hai!
          </p>

          <div className="badge-row">
            {BADGES.map((b) => (
              <span className="badge" key={b.label}>
                <span className="badge-emoji">{b.emoji}</span>
                {b.label}
              </span>
            ))}
          </div>

          <div className="about-stats">
            <div>
              <b>{config.age.split(" ")[0]}</b>
              <span>Years of joy</span>
            </div>
            <div>
              <b>∞</b>
              <span>Cutest smiles</span>
            </div>
            <div>
              <b>100%</b>
              <span>Royalty</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
