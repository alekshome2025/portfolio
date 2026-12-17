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
  'ai-image-generation': { title: 'AI Image Generation', desc: 'GPT-Image, Midjourney, Diffusion' },
  'poster-calendar': { title: 'Poster & Calendar Design', desc: 'Event Posters, Wall Calendars' },
  'presentation-design': { title: 'Presentation Design', desc: 'Pitch Decks, Investor Slides' },
  'marketplace-cards': { title: 'Marketplace Cards', desc: 'WB/Ozon/Amazon Templates' },
  'article-research': { title: 'Article Research', desc: 'RAG Analysis, Competitor Studies' }
};

function generateHero(projectId, projectInfo) {
  const w = 800;
  const h = 600;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext('2d');
  
  // Gradient background
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, COLORS.primary);
  grad.addColorStop(1, COLORS.secondary);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  
  // Pattern
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  for (let i = 0; i < 15; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const size = Math.random() * 4;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  
  // Content
  ctx.fillStyle = COLORS.white;
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(projectInfo.title, w / 2, h / 2 - 20);
  
  ctx.font = '16px Inter, sans-serif';
  ctx.fillText(projectInfo.desc, w / 2, h / 2 + 30);
  
  // Icon
  ctx.fillStyle = COLORS.accent;
  ctx.beginPath();
  ctx.arc(w / 2, h - 80, 12, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.strokeStyle = COLORS.white;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w / 2 + 20, h - 80, 8, 0, Math.PI * 2);
  ctx.stroke();
  
  return canvas;
}

const base = process.cwd();
const publicPath = path.join(base, 'public/projects');

Object.entries(projectTypes).forEach(([projectId, info]) => {
  const dest = path.join(publicPath, projectId, 'hero.png');
  const canvas = generateHero(projectId, info);
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(dest, buffer);
  console.log(`✓ Created: ${dest}`);
});

console.log('\n✅ All hero images generated!');