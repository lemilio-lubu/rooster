/**
 * Generates PWA PNG icons using Canvas API (Node 18+ with --experimental-vm-modules).
 * Run: node generate-icons.mjs
 *
 * If canvas is not available, install: npm install canvas
 * Or use any online SVG→PNG converter with the SVG below.
 */

import { createCanvas } from 'canvas';
import { writeFileSync } from 'fs';
import { resolve } from 'path';

function drawIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const radius = size * 0.18;

  // Background rounded rect
  ctx.fillStyle = '#ff3e00';
  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.lineTo(size - radius, 0);
  ctx.quadraticCurveTo(size, 0, size, radius);
  ctx.lineTo(size, size - radius);
  ctx.quadraticCurveTo(size, size, size - radius, size);
  ctx.lineTo(radius, size);
  ctx.quadraticCurveTo(0, size, 0, size - radius);
  ctx.lineTo(0, radius);
  ctx.quadraticCurveTo(0, 0, radius, 0);
  ctx.closePath();
  ctx.fill();

  // Letter "F"
  ctx.fillStyle = '#ffffff';
  ctx.font = `900 ${size * 0.55}px Arial Black, Impact, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('F', size / 2, size / 2 + size * 0.03);

  return canvas.toBuffer('image/png');
}

try {
  const sizes = [192, 512];
  for (const size of sizes) {
    const buf = drawIcon(size);
    const path = resolve(`public/pwa-${size}x${size}.png`);
    writeFileSync(path, buf);
    console.log(`Created: ${path}`);
  }

  // Apple touch icon (180x180)
  const appleBuf = drawIcon(180);
  writeFileSync(resolve('public/apple-touch-icon.png'), appleBuf);
  console.log('Created: public/apple-touch-icon.png');

  console.log('\nIcons generated successfully!');
} catch (e) {
  console.error('canvas package not available. Install it with: npm install canvas');
  console.error('Or convert public/favicon.svg to PNG manually using an online tool.');
}
