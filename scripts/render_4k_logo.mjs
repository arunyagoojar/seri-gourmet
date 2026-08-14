import { Resvg } from '@resvg/resvg-js';
import fs from 'fs';
import path from 'path';

// Clean, minimalist typography-only logo for "Serí — THE GOURMET KITCHEN"
// No frames, badges, or distracting borders. Pure French typography & refined letter-spacing.

// 1. Centered Wordmark (Transparent Background)
const svgWordmarkCenteredTransparent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,600&amp;family=Montserrat:wght@700&amp;display=swap');
      .seri-title { 
        font-family: 'Playfair Display', Georgia, 'Times New Roman', serif; 
        font-size: 260px; 
        fill: #52091D; 
      }
      .seri-subtitle { 
        font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif; 
        font-size: 34px; 
        font-weight: 700; 
        letter-spacing: 14px; 
        fill: #52091D; 
      }
    </style>
  </defs>

  <g transform="translate(500, 290)" text-anchor="middle">
    <text class="seri-title">
      <tspan style="font-style: normal; font-weight: 600;">S</tspan><tspan style="font-style: italic; font-weight: 600;">er</tspan><tspan style="font-style: italic; font-weight: 600;">í</tspan>
    </text>
  </g>

  <g transform="translate(507, 410)" text-anchor="middle">
    <text class="seri-subtitle">
      THE GOURMET KITCHEN
    </text>
  </g>
</svg>`;

// 2. Centered Wordmark (Deep Burgundy / Wine Canvas)
const svgWordmarkBurgundy = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,600&amp;family=Montserrat:wght@700&amp;display=swap');
      .bg-burgundy { fill: #4F091B; }
      .seri-title-cream { 
        font-family: 'Playfair Display', Georgia, 'Times New Roman', serif; 
        font-size: 260px; 
        fill: #FBF0E1; 
      }
      .seri-subtitle-cream { 
        font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif; 
        font-size: 34px; 
        font-weight: 700; 
        letter-spacing: 14px; 
        fill: #E5C378; 
      }
    </style>
  </defs>

  <rect width="1000" height="500" class="bg-burgundy" rx="16" />

  <g transform="translate(500, 290)" text-anchor="middle">
    <text class="seri-title-cream">
      <tspan style="font-style: normal; font-weight: 600;">S</tspan><tspan style="font-style: italic; font-weight: 600;">er</tspan><tspan style="font-style: italic; font-weight: 600;">í</tspan>
    </text>
  </g>

  <g transform="translate(507, 410)" text-anchor="middle">
    <text class="seri-subtitle-cream">
      THE GOURMET KITCHEN
    </text>
  </g>
</svg>`;

// 3. Dark Luxury Noir / Gold Edition (Transparent / Dark mode)
const svgWordmarkDarkGold = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="1000" height="500">
  <defs>
    <linearGradient id="goldTextGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F7E6B8" />
      <stop offset="45%" stop-color="#D4AF37" />
      <stop offset="85%" stop-color="#F2DE9C" />
      <stop offset="100%" stop-color="#AA7F28" />
    </linearGradient>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,600&amp;family=Montserrat:wght@700&amp;display=swap');
      .seri-title-gold { 
        font-family: 'Playfair Display', Georgia, serif; 
        font-size: 260px; 
        fill: url(#goldTextGrad); 
      }
      .seri-subtitle-gold { 
        font-family: 'Montserrat', sans-serif; 
        font-size: 34px; 
        font-weight: 700; 
        letter-spacing: 14px; 
        fill: url(#goldTextGrad); 
      }
    </style>
  </defs>

  <g transform="translate(500, 290)" text-anchor="middle">
    <text class="seri-title-gold">
      <tspan style="font-style: normal; font-weight: 600;">S</tspan><tspan style="font-style: italic; font-weight: 600;">er</tspan><tspan style="font-style: italic; font-weight: 600;">í</tspan>
    </text>
  </g>

  <g transform="translate(507, 410)" text-anchor="middle">
    <text class="seri-subtitle-gold">
      THE GOURMET KITCHEN
    </text>
  </g>
</svg>`;

// 4. Compact Navbar Header Lockup (Horizontal)
const svgWordmarkHorizontal = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 200" width="900" height="200">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,600&amp;family=Montserrat:wght@700&amp;display=swap');
      .seri-h-title { 
        font-family: 'Playfair Display', Georgia, serif; 
        font-size: 130px; 
        fill: currentColor; 
      }
      .seri-h-subtitle { 
        font-family: 'Montserrat', sans-serif; 
        font-size: 19px; 
        font-weight: 700; 
        letter-spacing: 9px; 
        fill: #52091D; 
      }
    </style>
  </defs>

  <g transform="translate(450, 115)" text-anchor="middle">
    <text class="seri-h-title">
      <tspan style="font-style: normal; font-weight: 600;">S</tspan><tspan style="font-style: italic; font-weight: 600;">er</tspan><tspan style="font-style: italic; font-weight: 600;">í</tspan>
    </text>
  </g>

  <g transform="translate(454, 168)" text-anchor="middle">
    <text class="seri-h-subtitle">
      THE GOURMET KITCHEN
    </text>
  </g>
</svg>`;

// 5. Minimal Single-Line "Serí" Wordmark
const svgWordmarkSingle = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 250" width="500" height="250">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;1,600&amp;display=swap');
      .seri-single { 
        font-family: 'Playfair Display', Georgia, serif; 
        font-size: 220px; 
        fill: currentColor; 
      }
    </style>
  </defs>

  <g transform="translate(250, 190)" text-anchor="middle">
    <text class="seri-single">
      <tspan style="font-style: normal; font-weight: 600;">S</tspan><tspan style="font-style: italic; font-weight: 600;">er</tspan><tspan style="font-style: italic; font-weight: 600;">í</tspan>
    </text>
  </g>
</svg>`;

async function renderPureTypographyLogos() {
  const publicDir = "/Users/arunyagoojar/Documents/Development/public";
  const imagesDir = "/Users/arunyagoojar/Documents/Development/public/images";
  const srcAssetsDir = "/Users/arunyagoojar/Documents/Development/src/assets";

  // Save clean SVG files
  fs.writeFileSync(path.join(publicDir, "seri-logo.svg"), svgWordmarkCenteredTransparent);
  fs.writeFileSync(path.join(publicDir, "seri-logo-transparent.svg"), svgWordmarkCenteredTransparent);
  fs.writeFileSync(path.join(publicDir, "seri-logo-burgundy.svg"), svgWordmarkBurgundy);
  fs.writeFileSync(path.join(publicDir, "seri-logo-gold.svg"), svgWordmarkDarkGold);
  fs.writeFileSync(path.join(publicDir, "seri-logo-horizontal.svg"), svgWordmarkHorizontal);
  fs.writeFileSync(path.join(publicDir, "seri-wordmark.svg"), svgWordmarkSingle);
  fs.writeFileSync(path.join(publicDir, "favicon.svg"), svgWordmarkSingle);

  console.log("Saved pure typography SVG files!");

  // Render 4K (4096px width) Ultra-HD PNGs
  const resvgTrans4K = new Resvg(svgWordmarkCenteredTransparent, { fitTo: { mode: 'width', value: 4096 } });
  const pngTrans4K = resvgTrans4K.render().asPng();

  const resvgBurgundy4K = new Resvg(svgWordmarkBurgundy, { fitTo: { mode: 'width', value: 4096 } });
  const pngBurgundy4K = resvgBurgundy4K.render().asPng();

  const resvgGold4K = new Resvg(svgWordmarkDarkGold, { fitTo: { mode: 'width', value: 4096 } });
  const pngGold4K = resvgGold4K.render().asPng();

  const resvgHoriz4K = new Resvg(svgWordmarkHorizontal, { fitTo: { mode: 'width', value: 4096 } });
  const pngHoriz4K = resvgHoriz4K.render().asPng();

  const resvgSingle4K = new Resvg(svgWordmarkSingle, { fitTo: { mode: 'width', value: 4096 } });
  const pngSingle4K = resvgSingle4K.render().asPng();

  // Save 4K PNGs
  fs.writeFileSync(path.join(publicDir, "seri-logo-4k.png"), pngTrans4K);
  fs.writeFileSync(path.join(publicDir, "seri-logo-burgundy-4k.png"), pngBurgundy4K);
  fs.writeFileSync(path.join(publicDir, "seri-logo-gold-4k.png"), pngGold4K);
  fs.writeFileSync(path.join(publicDir, "seri-logo-horizontal-4k.png"), pngHoriz4K);
  fs.writeFileSync(path.join(publicDir, "seri-wordmark-4k.png"), pngSingle4K);

  // Update default logo.png
  fs.writeFileSync(path.join(publicDir, "logo.png"), pngTrans4K);
  fs.writeFileSync(path.join(imagesDir, "logo.png"), pngTrans4K);
  fs.writeFileSync(path.join(srcAssetsDir, "logo.png"), pngTrans4K);

  console.log("All 4K typography logo PNGs successfully rendered!");
}

renderPureTypographyLogos().catch(console.error);
