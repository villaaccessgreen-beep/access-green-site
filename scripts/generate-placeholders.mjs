import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PALETTES = [
  ['#16241c', '#2c4435'],
  ['#1d2f24', '#3c5a44'],
  ['#2c4435', '#8ba888'],
  ['#16241c', '#b99a5b'],
];

function svgFor(label, w, h, paletteIndex) {
  const [c1, c2] = PALETTES[paletteIndex % PALETTES.length];
  return `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}" />
        <stop offset="100%" stop-color="${c2}" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)" />
    <circle cx="${w * 0.82}" cy="${h * 0.22}" r="${Math.min(w, h) * 0.18}" fill="#faf6ee" opacity="0.06" />
    <circle cx="${w * 0.15}" cy="${h * 0.8}" r="${Math.min(w, h) * 0.28}" fill="#faf6ee" opacity="0.05" />
    <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
      font-family="Georgia, serif" font-size="${Math.round(Math.min(w, h) * 0.07)}"
      fill="#faf6ee" opacity="0.75">${label}</text>
  </svg>`;
}

async function writeImage(outPath, label, w = 1200, h = 900, idx = 0) {
  const svg = svgFor(label, w, h, idx);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp(Buffer.from(svg)).jpeg({ quality: 78 }).toFile(outPath);
}

const PUB = path.resolve('public/uploads');

const jobs = [];

// villa images
const villaImgs = [
  ['villa/hero.jpg', 'Villa Access Green', 1920, 1280],
  ['villa/one-bedroom.jpg', 'One-Bedroom Villa', 1200, 900],
  ['villa/four-bedroom.jpg', 'Four-Bedroom Villa', 1200, 900],
  ['villa/story.jpg', 'The Story', 1200, 1400],
  ['villa/couples.jpg', 'Private for Two', 1200, 1400],
];
villaImgs.forEach(([p, l, w, h], i) => jobs.push([path.join(PUB, p.replace('.jpg', '.jpg')), l, w, h, i]));

// gallery groups
const galleryGroups = [
  ['inside', 12, 'Inside the Villa'],
  ['grounds', 11, 'The Grounds'],
  ['view', 7, 'The View'],
  ['nearby', 3, 'Nearby Rumassala'],
  ['tourism', 8, 'Tourism'],
  ['construction', 8, 'Construction'],
];
galleryGroups.forEach(([prefix, count, label]) => {
  for (let i = 1; i <= count; i++) {
    const id = `${prefix}-${String(i).padStart(2, '0')}`;
    jobs.push([path.join(PUB, `gallery/${id}.jpg`), `${label} ${i}`, 1000, 1000, i]);
  }
});

// tours
const tourImgs = [
  ['tours/galle-fort-hero.jpg', 'Galle Fort Tour', 1200, 900],
  ['tours/galle-fort-1.jpg', 'Galle Fort', 1000, 750],
  ['tours/galle-fort-2.jpg', 'Galle Fort Street', 1000, 750],
  ['tours/jungle-beach-hero.jpg', 'Jungle Beach Trip', 1200, 900],
  ['tours/jungle-beach-1.jpg', 'Jungle Beach', 1000, 750],
  ['tours/unawatuna-1.jpg', 'Unawatuna Beach', 1000, 750],
  ['tours/koggala-lake-hero.jpg', 'Koggala Lake Safari', 1200, 900],
  ['tours/koggala-lake-1.jpg', 'Koggala Lake', 1000, 750],
  ['tours/transfer-hero.jpg', 'Airport Transfers', 1200, 900],
];
tourImgs.forEach(([p, l, w, h], i) => jobs.push([path.join(PUB, p), l, w, h, i]));

// construction projects
const projectImgs = [
  ['projects/hilltop-villa-hero.jpg', 'Hilltop Villa', 1200, 900],
  ['projects/hilltop-villa-1.jpg', 'Hilltop Villa Detail', 1000, 750],
  ['projects/coastal-reno-hero.jpg', 'Coastal Renovation', 1200, 900],
  ['projects/coastal-reno-1.jpg', 'Coastal Interior', 1000, 750],
  ['projects/landscaping-hero.jpg', 'Landscaping Project', 1200, 900],
  ['projects/landscaping-1.jpg', 'Garden Path', 1000, 750],
  ['projects/family-home-hero.jpg', 'Family Home Build', 1200, 900],
  ['projects/family-home-1.jpg', 'Family Home Exterior', 1000, 750],
];
projectImgs.forEach(([p, l, w, h], i) => jobs.push([path.join(PUB, p), l, w, h, i]));

// site-level
jobs.push([path.resolve('public/og-default.jpg'), 'Access Green', 1200, 630, 0]);

await Promise.all(jobs.map(([p, l, w, h, i]) => writeImage(p, l, w, h, i)));

console.log(`Generated ${jobs.length} placeholder images.`);
