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

const dirs = {
  poster: 'public/projects/poster-calendar/gallery/calendars',
  pres: 'public/projects/presentation-design/gallery/pitch-decks',
  marketplace: 'public/projects/marketplace-cards/gallery/templates',
  research: 'public/projects/article-research/gallery/reports'
};

function mkdirs(...dirs) {
  dirs.forEach(d => {
    const fullPath = path.join(process.cwd(), d);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
  });
}

function saveImage(canvas, filePath) {
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(filePath, buffer);
  console.log(`✓ Created: ${filePath}`);
}

function createImage(width, height, drawFn, filePath) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  saveImage(canvas, filePath);
}

// Calendar image
function calendarImage(ctx, w, h) {
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, w, h);
  
  ctx.fillStyle = COLORS.primary;
  ctx.fillRect(0, 0, w, 80);
  
  ctx.fillStyle = COLORS.white;
  ctx.font = 'bold 24px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('2025 Архитектура Москвы', w / 2, 50);
  
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(100, 120, w - 200, 500);
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 2;
  ctx.strokeRect(100, 120, w - 200, 500);
  
  ctx.fillStyle = COLORS.text;
  ctx.font = '14px Inter, sans-serif';
  const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
  for (let i = 0; i < 12; i++) {
    ctx.fillText(months[i], 140 + i * 60, 170);
  }
  
  ctx.fillStyle = COLORS.accent;
  ctx.font = '14px Inter, sans-serif';
  ctx.fillText('300 DPI • Печатный календарь', w / 2, h - 50);
}

// Presentation slide
function presentationSlide(ctx, w, h) {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, COLORS.primary);
  grad.addColorStop(1, COLORS.secondary);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(60, 60, w - 120, h - 120);
  
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 3;
  ctx.strokeRect(60, 60, w - 120, h - 120);
  
  ctx.fillStyle = COLORS.text;
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TaskFlow AI', w / 2, 140);
  
  ctx.font = '18px Inter, sans-serif';
  ctx.fillStyle = COLORS.secondary;
  ctx.fillText('Intelligent Project Management', w / 2, 190);
}

// Marketplace card
function marketplaceCard(ctx, w, h, platform) {
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, w, h);
  
  const headerColor = platform === 'amazon' ? '#FF9900' : 
                      platform === 'ozon' ? '#FF6600' : COLORS.primary;
  
  ctx.fillStyle = headerColor;
  ctx.fillRect(0, 0, w, 80);
  
  ctx.fillStyle = COLORS.white;
  ctx.font = 'bold 20px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(platform.toUpperCase(), w / 2, 55);
  
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(40, 100, w - 80, h - 220);
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 100, w - 80, h - 220);
  
  ctx.fillStyle = COLORS.text;
  ctx.font = 'bold 16px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Нож NUYING Smart Knife', w / 2, 170);
  
  ctx.fillStyle = COLORS.accent;
  ctx.font = 'bold 22px Inter, sans-serif';
  ctx.fillText('2490 ₽', w / 2, 210);
  
  ctx.fillStyle = '#FFD700';
  ctx.font = '14px Inter, sans-serif';
  ctx.fillText('★★★★☆ 4.8', w / 2, 260);
  
  ctx.fillStyle = COLORS.muted;
  ctx.font = '12px Inter, sans-serif';
  ctx.fillText(`Template: ${platform.toUpperCase()} Card`, w / 2, h - 40);
}

// Research report cover
function researchReportCover(ctx, w, h) {
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, w, h);
  
  ctx.fillStyle = COLORS.primary;
  ctx.fillRect(0, 0, 80, h);
  
  ctx.fillStyle = COLORS.text;
  ctx.font = 'bold 28px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('RAG Benchmark Report 2026', w / 2, 150);
  
  ctx.font = '16px Inter, sans-serif';
  ctx.fillStyle = COLORS.secondary;
  ctx.fillText('Model Comparison & Production Guide', w / 2, 200);
  
  const stats = [
    { label: 'Models Tested', value: '15+' },
    { label: 'Accuracy', value: '93.4%' },
    { label: 'Cost/Query', value: '$0.002' },
    { label: 'Latency', value: '1.9s' }
  ];
  
  ctx.fillStyle = COLORS.white;
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 2;
  
  stats.forEach((s, i) => {
    ctx.strokeRect(100 + i * 160, 250, 140, 100);
    ctx.fillStyle = COLORS.text;
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.fillText(s.value, 170 + i * 160, 320);
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(s.label, 170 + i * 160, 365);
  });
  
  ctx.fillStyle = COLORS.muted;
  ctx.font = '12px Inter, sans-serif';
  ctx.fillText('Report compiled: December 17, 2026', w / 2, h - 50);
}

// Generate all images
const base = process.cwd();

// Create directories
Object.values(dirs).forEach(dir => {
  const fullPath = path.join(base, dir);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

createImage(1200, 800, calendarImage, path.join(base, dirs.poster, '2025-architecture-calendar.png'));
createImage(1280, 720, presentationSlide, path.join(base, dirs.pres, 'investor-pitch-cover.png'));
createImage(600, 800, (ctx, w, h) => marketplaceCard(ctx, w, h, 'wb'), path.join(base, dirs.marketplace, 'wb-main-photo-mockup.png'));
createImage(600, 800, (ctx, w, h) => marketplaceCard(ctx, w, h, 'ozon'), path.join(base, dirs.marketplace, 'ozon-lifestyle-mockup.png'));
createImage(600, 800, (ctx, w, h) => marketplaceCard(ctx, w, h, 'amazon'), path.join(base, dirs.marketplace, 'amazon-a-plus-mockup.png'));
createImage(800, 1000, researchReportCover, path.join(base, dirs.research, 'rag-benchmark-cover.png'));

console.log('\n✅ All images created successfully!');