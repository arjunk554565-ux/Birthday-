const BALLOONS = [
  { left: "4%", size: 66, color: "#FFC107", delay: 0, dur: 13 },
  { left: "14%", size: 42, color: "#7FC8F8", delay: 2.4, dur: 16 },
  { left: "26%", size: 54, color: "#111111", delay: 4.1, dur: 14 },
  { left: "39%", size: 36, color: "#FFE08A", delay: 1.2, dur: 18 },
  { left: "52%", size: 62, color: "#FFC107", delay: 5.2, dur: 15 },
  { left: "64%", size: 44, color: "#7FC8F8", delay: 3.3, dur: 17 },
  { left: "76%", size: 58, color: "#111111", delay: 6.1, dur: 13.5 },
  { left: "86%", size: 38, color: "#FFD966", delay: 0.8, dur: 19 },
  { left: "94%", size: 50, color: "#FFC107", delay: 4.8, dur: 16.5 },
];

export default function Balloons({ count = 9, dark = false }) {
  return (
    <div className={`balloons ${dark ? "balloons-dark" : ""}`} aria-hidden="true">
      {BALLOONS.slice(0, count).map((b, i) => (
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
  );
}
