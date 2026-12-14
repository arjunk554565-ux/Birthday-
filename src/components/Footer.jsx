import { useEffect, useState } from "react";
import Crown from "./Crown";
import { config } from "../config";
import { playSong, stopSong } from "../lib/song";

export default function Footer() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => stopSong(), []);

  function toggle() {
    if (playing) {
      stopSong();
      setPlaying(false);
      return;
    }
    const started = playSong(() => setPlaying(false));
    setPlaying(Boolean(started));
  }

  return (
    <footer className="footer" id="footer">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container footer-inner">
        <Crown className="footer-crown" />
        <p className="footer-name">Happy Birthday, {config.name}</p>
        <p className="footer-age">{config.age} · Our Little Superstar</p>

        <button className={`btn btn-gold btn-lg song-btn ${playing ? "is-playing" : ""}`} onClick={toggle}>
          <span className="song-icon" aria-hidden="true">{playing ? "■" : "♪"}</span>
          {playing ? "Stop Song" : "Happy Birthday Song"}
        </button>

        <div className="footer-line" aria-hidden="true" />

        <p className="footer-love">
          Made With Love By Bhaiya <span className="heart">❤️</span>
        </p>
        <p className="footer-note">Cake, balloons aur dher saari duaein — sirf tumhare liye.</p>
      </div>
    </footer>
  );
}
