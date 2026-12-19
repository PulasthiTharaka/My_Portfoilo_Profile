// Resizes and compresses the source photos into web-ready assets, and
// builds the favicon / PWA icons and the social share (Open Graph) image.
//
// Usage:  npm run images -- "<folder with the original photos>"
// Default source folder: ../../BIO (next to this project on the author's machine).
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = path.resolve(root, process.argv[2] ?? '../../BIO');
const profileOut = path.join(root, 'src/assets/profile');
const publicOut = path.join(root, 'public');

const photos = [
  { file: 'WhatsApp Image 2026-12-20 at 12.30.37 AM.jpeg', out: 'profile-hero.jpg' },
  { file: 'WhatsApp Image 2026-12-20 at 12.30.37 AM (1).jpeg', out: 'profile-about.jpg' },
  { file: 'WhatsApp Image 2026-12-20 at 12.30.38 AM.jpeg', out: 'profile-casual.jpg' },
];

const monogram = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ff2e6e"/><stop offset="1" stop-color="#b3003a"/>
  </linearGradient></defs>
  <rect width="64" height="64" rx="14" fill="#0b0b10"/>
  <rect x="3" y="3" width="58" height="58" rx="12" fill="none" stroke="url(#g)" stroke-width="2.5"/>
  <text x="32" y="42" text-anchor="middle" font-family="Poppins, Arial, sans-serif"
        font-size="26" font-weight="700" fill="#ffffff">PG</text>
</svg>`;

await mkdir(profileOut, { recursive: true });

for (const { file, out } of photos) {
  const info = await sharp(path.join(src, file))
    .rotate()
    .resize({ width: 900, height: 1200, fit: 'cover', position: 'top' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(path.join(profileOut, out));
  console.log(`profile/${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}

// Social share image: dark canvas with the hero portrait on the right.
const portrait = await sharp(path.join(src, photos[0].file))
  .rotate()
  .resize({ width: 470, height: 630, fit: 'cover', position: 'top' })
  .toBuffer();
const ogText = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><radialGradient id="r" cx="0.2" cy="0.3" r="0.8">
    <stop offset="0" stop-color="#3a0015"/><stop offset="1" stop-color="#07070a"/>
  </radialGradient></defs>
  <rect width="1200" height="630" fill="url(#r)"/>
  <text x="70" y="270" font-family="Poppins, Arial, sans-serif" font-size="64" font-weight="700" fill="#fff">Pulasthi Gunasekara</text>
  <text x="70" y="335" font-family="Poppins, Arial, sans-serif" font-size="34" fill="#ff2e6e">Senior Software Engineer</text>
  <text x="70" y="395" font-family="Poppins, Arial, sans-serif" font-size="24" fill="#a8a8b8">Enterprise apps · APIs · SQL databases · Mobile</text>
</svg>`);
await sharp(ogText)
  .composite([{ input: portrait, left: 730, top: 0 }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(publicOut, 'og-image.jpg'));
console.log('public/og-image.jpg');

for (const size of [192, 512]) {
  await sharp(Buffer.from(monogram(size))).png().toFile(path.join(publicOut, `icon-${size}.png`));
}
await sharp(Buffer.from(monogram(180))).png().toFile(path.join(publicOut, 'apple-touch-icon.png'));
console.log('public/icon-192.png, icon-512.png, apple-touch-icon.png');
