const { createCanvas, loadImage } = require('canvas');
const fs = require('fs');
const path = require('path');

// Brand colors
const COLORS = {
  primary: '#2563EB',
  secondary: '#7C3AED',
  accent: '#F59E0B',
  background: '#F8FAFC',
  text: '#1F2937',
  white: '#FFFFFF',
  black: '#111827'
};

// Create image for AI Image Generation project
function createAIImageGalleryImage(outputPath, index) {
  const width = 800;
  const height = 600;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, COLORS.primary);
  gradient.addColorStop(1, COLORS.secondary);
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Add subtle pattern
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  for (let i = 0; i < 20; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = Math.random() * 3;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  // Add text
  ctx.fillStyle = COLORS.white;
  ctx.font = 'bold 24px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('AI Image Generation', width / 2, height / 2 - 20);
  
  ctx.font = '16px Inter, sans-serif';
  ctx.fillText('GPT-Image / Midjourney / Diffusion', width / 2, height / 2 + 30);

  // Add tech pattern
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(50, 50);
  ctx.lineTo(width - 50, height - 50);
  ctx.stroke();

  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(outputPath, buffer);
  console.log(`Created: ${outputPath}`);
}

// Create poster/calendar image
function createPosterImage(outputPath, title) {
  const width = 1200;
  const height = 800;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, width, height);

  // Header
  ctx.fillStyle = COLORS.primary;
  ctx.fillRect(0, 0, width, 120);
  
  ctx.fillStyle = COLORS.white;
  ctx.font = 'bold 36px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, width / 2, 60);

  // Calendar grid
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(80, 160, width - 160, 500);
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 2;

  for (let i = 0; i <= 12; i++) {
    ctx.beginPath();
    ctx.moveTo(80 + i * 100, 160);
    ctx.lineTo(80 + i * 100, 660);
    ctx.stroke();
  }

  for (let i = 0; i <= 5; i++) {
    ctx.beginPath();
    ctx.moveTo(80, 160 + i * 100);
    ctx.lineTo(width - 80, 160 + i * 100);
    ctx.stroke();
  }

  // Month labels
  ctx.fillStyle = COLORS.text;
  ctx.font = '14px Inter, sans-serif';
  const months = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
  for (let i = 0; i < 12; i++) {
    ctx.fillText(months[i], 130 + i * 100, 200);
  }

  // Date numbers
  ctx.font = '12px Inter, sans-serif';
  let y = 230;
  for (let row = 0; row < 5; row++) {
    let num = 1 + row * 7;
    for (let col = 0; col < 7 && num <= 31; col++) {
      ctx.fillText(num, 110 + col * 100, y);
      num++;
    }
    y += 100;
    if (row === 0) row = -1; // Skip after first row for proper month alignment
  }

  // Footer info
  ctx.fillStyle = COLORS.accent;
  ctx.font = '14px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('2025 • Архитектура Москвы', width / 2, 600);
  ctx.fillText('300 DPI • CMYK • Печать в типографию', width / 2, 630);

  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(outputPath, buffer);
  console.log(`Created: ${outputPath}`);
}

// Create presentation slide
function createPresentationSlide(outputPath, title, subtitle) {
  const width = 1280;
  const height = 720;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Gradient background
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, COLORS.primary);
  gradient.addColorStop(1, COLORS.secondary);
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Content area
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(80, 80, width - 160, height - 160);
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 3;
  ctx.strokeRect(80, 80, width - 160, height - 160);

  // Title
  ctx.fillStyle = COLORS.text;
  ctx.font = 'bold 32px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, width / 2, 150);

  // Subtitle
  ctx.font = '18px Inter, sans-serif';
  ctx.fillStyle = COLORS.secondary;
  ctx.fillText(subtitle, width / 2, 200);

  // Icons/boxes for content
  ctx.fillStyle = COLORS.accent;
  ctx.fillRect(150, 260, 120, 80);
  ctx.fillStyle = COLORS.white;
  ctx.font = '12px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Feature 1', 210, 310);

  ctx.fillRect(300, 260, 120, 80);
  ctx.fillText('Feature 2', 360, 310);

  ctx.fillRect(450, 260, 120, 80);
  ctx.fillText('Feature 3', 510, 310);

  // Footer
  ctx.fillStyle = COLORS.primary;
  ctx.font = '14px Inter, sans-serif';
  ctx.fillText('Professional Presentation Template', width / 2, height - 50);

  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(outputPath, buffer);
  console.log(`Created: ${outputPath}`);
}

// Create marketplace card mockup
function createMarketplaceCard(outputPath, platform) {
  const width = 600;
  const height = 800;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, width, height);

  // Header
  ctx.fillStyle = platform === 'amazon' ? '#FF9900' : 
                  platform === 'ozon' ? '#FF6600' : 
                  platform === 'wb' ? '#00B0FF' : COLORS.primary;
  ctx.fillRect(0, 0, width, 60);

  // Product image placeholder
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(60, 70, 480, 360);
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 2;
  ctx.strokeRect(60, 70, 480, 360);

  // Product title
  ctx.fillStyle = COLORS.text;
  ctx.font = 'bold 16px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Нож NUYING Smart Knife', width / 2, 140);

  // Price
  ctx.fillStyle = platform === 'amazon' ? '#FF9900' : 
                  platform === 'ozon' ? '#FF6600' : 
                  platform === 'wb' ? '#00B0FF' : COLORS.accent;
  ctx.font = 'bold 24px Inter, sans-serif';
  ctx.fillText('2 490 ₽', width / 2, 190);

  // Rating
  ctx.fillStyle = '#FFD700';
  ctx.font = '14px Inter, sans-serif';
  ctx.fillText('★★★★☆ 4.7', width / 2, 230);

  // Features tags
  const tags = ['Гарантия 2 года', 'VG-10 сталь', 'Легкий'];
  ctx.fillStyle = platform === 'wb' ? COLORS.white : COLORS.primary;
  ctx.strokeStyle = platform === 'wb' ? COLORS.primary : COLORS.accent;
  ctx.lineWidth = 2;
  
  tags.forEach((tag, i) => {
    ctx.strokeRect(80 + i * 180, 260, 160, 35);
    ctx.fillStyle = ctx.strokeStyle;
    ctx.font = '12px Inter, sans-serif';
    ctx.fillText(tag, 160 + i * 180, 283);
    ctx.fillStyle = COLORS.background;
  });

  // Platform label
  ctx.fillStyle = platform === 'wb' ? COLORS.primary : 
                  platform === 'ozon' ? COLORS.accent : 
                  platform === 'amazon' ? '#FF9900' : COLORS.secondary;
  ctx.font = 'bold 14px Inter, sans-serif';
  ctx.fillText(`Template: ${platform.toUpperCase()}`, width / 2, height - 40);

  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(outputPath, buffer);
  console.log(`Created: ${outputPath}`);
}

// Create research report cover
function createResearchCover(outputPath) {
  const width = 800;
  const height = 1000;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, width, height);

  // Accent bar
  ctx.fillStyle = COLORS.primary;
  ctx.fillRect(0, 0, 60, height);

  // Title
  ctx.fillStyle = COLORS.text;
  ctx.font = 'bold 36px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('RAG Benchmark Report 2026', width / 2, 120);

  // Subtitle
  ctx.font = '18px Inter, sans-serif';
  ctx.fillStyle = COLORS.secondary;
  ctx.fillText('Comprehensive Analysis of LLM RAG Applications', width / 2, 170);

  // Stats boxes
  ctx.fillStyle = COLORS.white;
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 2;

  const stats = [
    { label: 'Models Tested', value: '15+' },
    { label: 'Accuracy', value: '93.4%' },
    { label: 'Cost/Query', value: '$0.002' },
    { label: 'Latency', value: '1.9s' }
  ];

  stats.forEach((stat, i) => {
    ctx.strokeRect(100 + i * 170, 220, 150, 100);
    ctx.fillStyle = COLORS.text;
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.fillText(stat.value, 175 + i * 170, 280);
    ctx.font = '12px Inter, sans-serif';
    ctx.fillStyle = COLORS.muted || '#6B7280';
    ctx.fillText(stat.label, 175 + i * 170, 310);
  });

  // Footer info
  ctx.fillStyle = COLORS.muted || '#6B7280';
  ctx.font = '12px Inter, sans-serif';
  ctx.fillText('Report compiled: December 17, 2026', width / 2, height - 80);
  ctx.fillText('Source: Internal Testing + Public Benchmarks', width / 2, height - 55);

  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(outputPath, buffer);
  console.log(`Created: ${outputPath}`);
}

// Generate all images
async function generateAllImages() {
  const projectsPath = path.join(__dirname, '../public/projects');

  // AI Image Generation
  const aiPath = path.join(projectsPath, 'ai-image-generation/gallery/portfolio-samples');
  fs.mkdirSync(aiPath, { recursive: true });
  createAIImageGalleryImage(path.join(aiPath, 'portfolio-hero.png'), 1);

  // Poster Calendar
  const posterPath = path.join(projectsPath, 'poster-calendar/gallery/calendars');
  fs.mkdirSync(posterPath, { recursive: true });
  createPosterImage(path.join(posterPath, '2025-architecture-calendar.png'), '2025 Архитектура Москвы');

  // Presentation Design
  const presPath = path.join(projectsPath, 'presentation-design/gallery/pitch-decks');
  fs.mkdirSync(presPath, { recursive: true });
  createPresentationSlide(path.join(presPath, 'investor-pitch-cover.png'), 'TaskFlow AI', 'Intelligent Project Management');

  // Marketplace Cards
  const marketplacePath = path.join(projectsPath, 'marketplace-cards/gallery/templates');
  fs.mkdirSync(marketplacePath, { recursive: true });
  createMarketplaceCard(path.join(marketplacePath, 'wb-main-photo-mockup.png'), 'wb');
  createMarketplaceCard(path.join(marketplacePath, 'ozon-lifestyle-mockup.png'), 'ozon');
  createMarketplaceCard(path.join(marketplacePath, 'amazon-a-plus-mockup.png'), 'amazon');

  // Article Research
  const researchPath = path.join(projectsPath, 'article-research/gallery/reports');
  fs.mkdirSync(researchPath, { recursive: true });
  createResearchCover(path.join(researchPath, 'rag-benchmark-cover.png'));

  console.log('\n✅ All images generated successfully!');
}

generateAllImages().catch(console.error);