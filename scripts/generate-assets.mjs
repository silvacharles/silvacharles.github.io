import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const publicDir = path.resolve('./public');
const svgPath = path.join(publicDir, 'favicon.svg');

async function generateFavicons() {
  const svgBuffer = fs.readFileSync(svgPath);

  // Generate favicon PNGs
  const faviconSizes = [16, 32, 192, 512];

  for (const size of faviconSizes) {
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(path.join(publicDir, `favicon-${size}.png`));
    console.log(`Generated favicon-${size}.png`);
  }

  // Generate apple-touch-icon (180x180)
  await sharp(svgBuffer)
    .resize(180, 180)
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('Generated apple-touch-icon.png');

  // Generate safari-pinned-tab.svg (copy the original SVG)
  fs.copyFileSync(svgPath, path.join(publicDir, 'safari-pinned-tab.svg'));
  console.log('Generated safari-pinned-tab.svg');
}

async function generateOgImage() {
  // Create a simple OG image using SVG
  const ogSvg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0a0a0a;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#1a1a1a;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#10b981;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#059669;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="600" cy="315" r="200" fill="url(#accent)" opacity="0.08"/>
  <circle cx="600" cy="315" r="150" fill="url(#accent)" opacity="0.12"/>
  <circle cx="600" cy="315" r="100" fill="url(#accent)" opacity="0.15"/>

  <text x="600" y="260" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="700" fill="#ededed" text-anchor="middle" letter-spacing="-0.02em">Charles Silva</text>
  <text x="600" y="320" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="500" fill="#10b981" text-anchor="middle">Consultor de TI · Redes · Design Gráfico · SEO</text>
  <text x="600" y="380" font-family="system-ui, -apple-system, sans-serif" font-size="18" fill="#a1a1a1" text-anchor="middle">Transformando ideias em soluções digitais</text>

  <text x="600" y="520" font-family="system-ui, -apple-system, sans-serif" font-size="16" fill="#71717a" text-anchor="middle">silvacharles.github.io</text>
</svg>`;

  await sharp(Buffer.from(ogSvg))
    .png()
    .toFile(path.join(publicDir, 'og-image.png'));
  console.log('Generated og-image.png');
}

await generateFavicons();
await generateOgImage();
console.log('All assets generated successfully!');