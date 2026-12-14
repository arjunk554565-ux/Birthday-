import { useEffect, useState } from "react";

// Try the same file name with other common photo extensions before giving up.
const EXTS = ["jpg", "jpeg", "JPG", "JPEG", "png", "PNG", "webp"];

function candidates(src = "") {
  const match = src.match(/^(.*)\.([a-zA-Z]+)$/);
  if (!match) return [src];
  const [, base, own] = match;
  return [src, ...EXTS.filter((e) => e !== own).map((e) => `${base}.${e}`)];
}

export default function Photo({ src, alt, className = "", eager = false, style, label }) {
  const list = candidates(src);
  const [tryIndex, setTryIndex] = useState(0);
  const failed = tryIndex >= list.length;

  // A new photo (for example one just added) must be tried from the start again.
  useEffect(() => {
    setTryIndex(0);
  }, [src]);

  if (failed) {
    return (
      <div className={`photo-missing ${className}`} style={style} role="img" aria-label={alt}>
        <span className="photo-missing-ring" aria-hidden="true" />
        <span className="photo-missing-crown" aria-hidden="true">👑</span>
        <span className="photo-missing-text">{label || "Photo"}</span>
      </div>
    );
  }

  return (
    <img
      src={list[tryIndex]}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setTryIndex((i) => i + 1)}
    />
  );
}
