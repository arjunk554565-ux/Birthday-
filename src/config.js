/* 👑 EDIT EVERYTHING HERE — name, age and birthday date. */

// Every image you put in public/photos is picked up automatically, in name order.
// Photo 1 goes in the hero, photo 2 in About, all of them in the gallery.
const photoFiles = Object.entries(
  import.meta.glob("../public/photos/*", { eager: true, query: "?url", import: "default" })
)
  .filter(([path]) => /\.(jpe?g|png|webp|avif)$/i.test(path))
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url]) => url);

export const config = {
  name: "Mrityunjay",
  age: "4 Years Old",
  // Birthday date as DD/MM/YYYY: 15/12/2026
  birthday: "2026-12-15T00:00:00",
  photos:
    photoFiles.length > 0
      ? photoFiles
      : ["/photos/photo-1.jpg", "/photos/photo-2.jpg", "/photos/photo-3.jpg"],
  photoCount: photoFiles.length,
};


export const birthdayDate = new Date(config.birthday);

export const aiImages = [
  { src: "/images/cake-poster.webp", alt: "Golden crown birthday cake" },
  { src: "/images/balloons.webp", alt: "Golden, black and sky blue balloons" },
  { src: "/images/crown.webp", alt: "Golden royal crown" },
  { src: "/images/superhero.webp", alt: "Cute baby superhero" },
  { src: "/images/toy-car.webp", alt: "Toy car with gifts" },
  { src: "/images/gifts.webp", alt: "Gift boxes with golden ribbons" },
  { src: "/images/jungle.webp", alt: "Jungle birthday party" },
  { src: "/images/moon.webp", alt: "Smiling moon and stars" },
  { src: "/images/frame.webp", alt: "Golden photo frame" },
  { src: "/images/hero-bg.webp", alt: "Golden confetti and bokeh" },
];
