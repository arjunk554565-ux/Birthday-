import { useEffect, useState } from "react";
import { config } from "../config";

// Photos the user adds from the page are kept in this browser (localStorage).
const KEY = "royal-birthday-photos";
const EVENT = "royal-photos-change";
const MAX_SIDE = 1400;
const QUALITY = 0.82;

export function readUserPhotos() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list.filter((src) => typeof src === "string") : [];
  } catch {
    return [];
  }
}

function save(list) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    throw new Error("These photos are too big for this browser. Try smaller photos.");
  }
  window.dispatchEvent(new Event(EVENT));
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("One file is not a photo this browser can read."));
    img.src = src;
  });
}

// Shrink the photo into a data URL. The whole photo is kept: no crop.
async function shrink(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImage(url);
    const w0 = img.naturalWidth || img.width;
    const h0 = img.naturalHeight || img.height;
    if (!w0 || !h0) throw new Error("One file is not a photo this browser can read.");
    const scale = Math.min(1, MAX_SIDE / Math.max(w0, h0));
    const w = Math.max(1, Math.round(w0 * scale));
    const h = Math.max(1, Math.round(h0 * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#111111";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL("image/jpeg", QUALITY);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function addUserPhotos(files) {
  const images = Array.from(files || []).filter((f) => f.type.startsWith("image/"));
  if (images.length === 0) {
    throw new Error("Please pick photo files (JPG, PNG or WebP).");
  }
  const list = [];
  for (const file of images.slice(0, 6)) {
    list.push(await shrink(file));
  }
  save(list);
}

export function clearUserPhotos() {
  save([]);
}

export function useUserPhotos() {
  const [photos, setPhotos] = useState(readUserPhotos);

  useEffect(() => {
    const sync = () => setPhotos(readUserPhotos());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return photos;
}

// Photos added on the page win; otherwise use the files in public/photos.
export function usePhotos() {
  const mine = useUserPhotos();
  return { photos: mine.length > 0 ? mine : config.photos, mine };
}
