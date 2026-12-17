const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

const COLORS = {
  primary: '#2563EB',
  secondary: '#7C3AED',
  accent: '#F59E0B',
  background: '#F8FAFC',
  text: '#1F2937',
  white: '#FFFFFF',
  black: '#111827',
  muted: '#6B7280'
};

const projectTypes = {
  'ai-image-generation': { title: 'AI Image Generation' },
  'poster-calendar': { title: 'Poster & Calendar Design' },
  'presentation-design': { title: 'Presentation Design' },
  'marketplace-cards': { title: 'Marketplace Cards' },
  'article-research': { title: 'Article Research' }
};

function generateThumb(projectId, projectInfo) {
  const w = 400;
  const h = 300;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext('2d');
  
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, w, h);
  
  ctx.fillStyle = COLORS.primary;
  ctx.fillRect(0, 0, w, 60);
  
  ctx.fillStyle = COLORS.white;
  ctx.font = 'bold 18px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(projectInfo.title, w / 2, 35);
  
  ctx.fillStyle = COLORS.muted;
  ctx.font = '12px Inter, sans-serif';
  ctx.fillText('Service', w / 2, h - 30);
  
  ctx.fillStyle = COLORS.accent;
  ctx.beginPath();
  ctx.arc(w / 2, h - 15, 6, 0, Math.PI * 2);
  ctx.fill();
  
  return canvas;
}

const base = process.cwd();
const publicPath = path.join(base, 'public/projects');

Object.entries(projectTypes).forEach(([projectId, info]) => {
  const dest = path.join(publicPath, projectId, 'thumb.png');
  const canvas = generateThumb(projectId, info);
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(dest, buffer);
  console.log(`✓ Created: ${dest}`);
});

console.log('\n✅ All thumb images generated!');