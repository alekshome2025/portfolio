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
  'ai-image-generation': {
    gallery: [
      { file: 'before-after-restoration.png', draw: (ctx, w, h) => { ctx.fillStyle = '#1a1a1a'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('Before/After Restoration', 50, 50); } },
      { file: 'identity-lock-demo.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.background; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.primary; ctx.fillText('Identity Lock Demo', 50, 50); } },
      { file: 'style-transfer.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.accent; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('Style Transfer', 50, 50); } },
      { file: 'defin-prompt-example.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.secondary; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('DEFIN Prompt Example', 50, 50); } },
      { file: 'upscale-8k.png', draw: (ctx, w, h) => { ctx.fillStyle = '#0f0f23'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.accent; ctx.fillText('Upscale to 8K', 50, 50); } },
      { file: 'character-consistency.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.primary; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('Character Consistency', 50, 50); } }
    ]
  },
  'poster-calendar': {
    gallery: [
      { file: 'calendar-2025-wall.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.white; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.primary; ctx.fillRect(0, 0, w, 80); ctx.fillStyle = COLORS.white; ctx.fillText('2025 Архитектура Москвы', w/2, 50); } },
      { file: 'calendar-desk.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.background; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.accent; ctx.fillText('Desktop Calendar', 50, h/2); } },
      { file: 'poster-techconf.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.black; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('TechConf 2026 Poster', 50, 50); } },
      { file: 'poster-ai-history.png', draw: (ctx, w, h) => { ctx.fillStyle = LINEAR_GRADIENT(ctx, COLORS.primary, COLORS.secondary); ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('История ИИ', 50, 50); } },
      { file: 'pdf-print-ready.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.muted; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('PDF Print Ready (300 DPI)', 50, 50); } },
      { file: 'grid-generator-code.png', draw: (ctx, w, h) => { ctx.fillStyle = '#1e1e1e'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.accent; ctx.fillText('Grid Generator Code', 50, 50); } }
    ]
  },
  'presentation-design': {
    gallery: [
      { file: 'pitch-deck-saas.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.primary; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('SaaS Pitch Deck', 50, 50); } },
      { file: 'course-prompt-eng.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.secondary; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('Prompt Engineering Course', 50, 50); } },
      { file: 'annual-report-cto.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.accent; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('Annual Report CTO', 50, 50); } },
      { file: 'infographic-slide.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.background; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = COLORS.primary; ctx.strokeRect(50, 50, w-100, h-100); ctx.fillStyle = COLORS.text; ctx.fillText('Infographic Slide Template', 50, h-30); } },
      { file: 'animation-timing.png', draw: (ctx, w, h) => { ctx.fillStyle = '#1a0f2e'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.accent; ctx.fillText('Animation Timing', 50, 50); } },
      { file: 'template-library.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.white; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.primary; ctx.fillRect(0, 0, w, 60); ctx.fillStyle = COLORS.white; ctx.fillText('Template Library', w/2, 50); } }
    ]
  },
  'marketplace-cards': {
    gallery: [
      { file: 'wb-main-photo.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.white; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.primary; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('WB Main Photo Template', 50, 50); } },
      { file: 'ozon-infographic.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.accent; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.black; ctx.fillText('Ozon Infographic', 50, 50); } },
      { file: 'yamarket-lifestyle.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.secondary; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('Yandex Market Lifestyle', 50, 50); } },
      { file: 'amazon-a-plus.png', draw: (ctx, w, h) => { ctx.fillStyle = '#FF9900'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.black; ctx.fillText('Amazon A+ Content', 50, 50); } },
      { file: 'etsy-process.png', draw: (ctx, w, h) => { ctx.fillStyle = '#6c4a9c'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('Etsy Process Shots', 50, 50); } },
      { file: 'comparison-chart.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.background; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.primary; ctx.fillRect(0, 0, w, 40); ctx.fillStyle = COLORS.text; ctx.fillText('Competition Comparison Chart', 50, 50); } }
    ]
  },
  'article-research': {
    gallery: [
      { file: 'competitive-matrix.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.white; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.primary; ctx.fillRect(0, 0, w, 80); ctx.fillStyle = COLORS.text; ctx.font = '16px sans-serif'; ctx.fillText('Competitive Matrix', w/2, 50); ctx.fillStyle = COLORS.muted; ctx.font = '12px sans-serif'; ctx.fillText('Feature Comparison', 50, 150); } },
      { file: 'user-pain-analysis.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.background; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.accent; ctx.fillText('User Pain Analysis', 50, 50); } },
      { file: 'tech-trend-landscape.png', draw: (ctx, w, h) => { ctx.fillStyle = LINEAR_GRADIENT(ctx, COLORS.secondary, COLORS.accent); ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('Tech Trend Landscape', 50, 50); } },
      { file: 'source-verification.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.muted; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('Source Verification', 50, 50); } },
      { file: 'synthesis-mindmap.png', draw: (ctx, w, h) => { ctx.fillStyle = '#1a1a1a'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.primary; ctx.fillText('Synthesis Mindmap', 50, 50); } },
      { file: 'report-deliverable.png', draw: (ctx, w, h) => { ctx.fillStyle = COLORS.primary; ctx.fillRect(0, 0, w, h); ctx.fillStyle = COLORS.white; ctx.fillText('Research Report Deliverable', 50, 50); } }
    ]
  }
};

function LINEAR_GRADIENT(ctx, c1, c2) {
  const grad = ctx.createLinearGradient(0, 0, 100, 100);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  return grad;
}

const base = process.cwd();

Object.entries(projectTypes).forEach(([projectId, config]) => {
  const galleryPath = path.join(base, 'public/projects', projectId, 'gallery');
  
  if (!fs.existsSync(galleryPath)) {
    fs.mkdirSync(galleryPath, { recursive: true });
  }
  
  config.gallery.forEach(({ file, draw }) => {
    const filePath = path.join(galleryPath, file);
    const w = 800;
    const h = 600;
    const canvas = createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    draw(ctx, w, h);
    
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(filePath, buffer);
    console.log(`✓ Created: ${filePath}`);
  });
});

console.log('\n✅ All gallery images generated!');