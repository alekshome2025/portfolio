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
  muted: '#6B7280',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  dark: '#1a1a2e'
};

// AI Image Generation Gallery
const aiImageGallery = [
  { file: 'before-after-restoration.png', title: 'Before/After Restoration' },
  { file: 'identity-lock-demo.png', title: 'Identity Lock Demo' },
  { file: 'style-transfer.png', title: 'Style Transfer' },
  { file: 'defin-prompt-example.png', title: 'DEFIN Prompt Example' },
  { file: 'upscale-8k.png', title: 'Upscale to 8K' },
  { file: 'character-consistency.png', title: 'Character Consistency' }
];

// Poster & Calendar Gallery
const posterGallery = [
  { file: 'calendar-2025-wall.png', title: '2025 Architecture Wall Calendar' },
  { file: 'calendar-desk.png', title: 'Desktop Calendar' },
  { file: 'poster-techconf.png', title: 'TechConf 2026 Poster' },
  { file: 'poster-ai-history.png', title: 'History of AI Poster' },
  { file: 'pdf-print-ready.png', title: 'PDF Print Ready (300 DPI)' },
  { file: 'grid-generator-code.png', title: 'Grid Generator Code' }
];

// Presentation Design Gallery
const presentationGallery = [
  { file: 'pitch-deck-saas.png', title: 'SaaS Pitch Deck' },
  { file: 'course-prompt-eng.png', title: 'Prompt Engineering Course' },
  { file: 'annual-report-cto.png', title: 'Annual Report CTO' },
  { file: 'infographic-slide.png', title: 'Infographic Slide Template' },
  { file: 'animation-timing.png', title: 'Animation Timing' },
  { file: 'template-library.png', title: 'Template Library' }
];

// Marketplace Cards Gallery
const marketplaceGallery = [
  { file: 'wb-main-photo.png', title: 'WB Main Photo Template' },
  { file: 'ozon-infographic.png', title: 'Ozon Infographic' },
  { file: 'yamarket-lifestyle.png', title: 'Yandex Market Lifestyle' },
  { file: 'amazon-a-plus.png', title: 'Amazon A+ Content' },
  { file: 'etsy-process.png', title: 'Etsy Process Shots' },
  { file: 'comparison-chart.png', title: 'Competition Comparison Chart' }
];

// Article Research Gallery
const researchGallery = [
  { file: 'competitive-matrix.png', title: 'Competitive Matrix' },
  { file: 'user-pain-analysis.png', title: 'User Pain Analysis' },
  { file: 'tech-trend-landscape.png', title: 'Tech Trend Landscape' },
  { file: 'source-verification.png', title: 'Source Verification' },
  { file: 'synthesis-mindmap.png', title: 'Synthesis Mindmap' },
  { file: 'report-deliverable.png', title: 'Research Report Deliverable' }
];

// Function to create AI Service image
function createAIServiceImage(ctx, w, h, title) {
  // Градиентный фон
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, COLORS.dark);
  gradient.addColorStop(0.5, COLORS.primary);
  gradient.addColorStop(1, COLORS.secondary);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  
  // Сетка
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 10; i++) {
    const x = (w / 10) * i;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let i = 0; i < 7; i++) {
    const y = (h / 7) * i;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  
  // Текст
  ctx.fillStyle = COLORS.white;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 20px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(title, w / 2, h / 2);
  
  // Иконка ИИ
  ctx.fillStyle = COLORS.white;
  ctx.beginPath();
  ctx.arc(w / 2, h / 2 + 50, 25, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = COLORS.primary;
  ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('AI', w / 2, h / 2 + 52);
}

// Function to create Poster/Calendar image
function createPosterImage(ctx, w, h, title) {
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, COLORS.secondary);
  gradient.addColorStop(1, COLORS.accent);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  
  ctx.fillStyle = COLORS.white;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(title, w / 2, h / 2);
  
  // Календарные цифры
  ctx.font = '48px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillStyle = COLORS.white;
  for (let i = 1; i <= 12; i++) {
    ctx.fillText(i, 50 + i * 60, h - 50);
  }
}

// Function to create Presentation image
function createPresentationImage(ctx, w, h, title) {
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, w, h);
  
  // Хедер
  ctx.fillStyle = COLORS.primary;
  ctx.fillRect(0, 0, w, 80);
  
  ctx.fillStyle = COLORS.white;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(title, w / 2, 35);
  
  // Слайды
  ctx.fillStyle = COLORS.white;
  ctx.strokeStyle = '#E5E7EB';
  ctx.lineWidth = 2;
  
  for (let i = 0; i < 3; i++) {
    const x = 40 + i * (w / 3);
    ctx.strokeRect(x, 100, (w / 3) - 60, h - 140);
    
    ctx.fillStyle = COLORS.primary;
    ctx.fillRect(x, 100, (w / 3) - 60, 30);
    
    ctx.fillStyle = COLORS.white;
    ctx.font = '14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(`Slide ${i + 1}`, x + 20, 120);
    
    ctx.fillStyle = COLORS.muted;
    ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('Content area', x + 20, h - 70);
  }
}

// Function to create Marketplace Card image
function createMarketplaceImage(ctx, w, h, title) {
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, COLORS.success);
  gradient.addColorStop(1, COLORS.primary);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  
  // Товар на белом фоне
  ctx.fillStyle = COLORS.white;
  ctx.beginPath();
  ctx.roundRect(w / 2 - 100, 80, 200, 240, 20);
  ctx.fill();
  
  ctx.fillStyle = COLORS.primary;
  ctx.fillRect(w / 2 - 80, 200, 160, 30);
  
  ctx.fillStyle = COLORS.white;
  ctx.font = 'bold 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PRODUCT', w / 2, 220);
  
  ctx.fillStyle = COLORS.white;
  ctx.font = '14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(title, w / 2, h - 40);
}

// Function to create Research image
function createResearchImage(ctx, w, h, title) {
  ctx.fillStyle = COLORS.dark;
  ctx.fillRect(0, 0, w, h);
  
  // Матрица
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(50, 80, w - 100, h - 180);
  
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 3;
  ctx.strokeRect(50, 80, w - 100, h - 180);
  
  // Сетка
  ctx.strokeStyle = '#374151';
  ctx.lineWidth = 1;
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(50, 80 + (h - 260) * i / 6);
    ctx.lineTo(w - 50, 80 + (h - 260) * i / 6);
    ctx.stroke();
  }
  
  ctx.fillStyle = COLORS.white;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(title, w / 2, 40);
  
  ctx.font = '48px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('🔍', w / 2, h / 2);
  
  ctx.font = '14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('Data Points', w / 2, h - 30);
}

// Create all gallery images
const galleries = [
  { dir: 'ai-image-generation', type: 'ai', items: aiImageGallery },
  { dir: 'poster-calendar', type: 'poster', items: posterGallery },
  { dir: 'presentation-design', type: 'presentation', items: presentationGallery },
  { dir: 'marketplace-cards', type: 'marketplace', items: marketplaceGallery },
  { dir: 'article-research', type: 'research', items: researchGallery }
];

galleries.forEach(({ dir, type, items }) => {
  const galleryPath = path.join(__dirname, '../public/projects', dir, 'gallery');
  
  if (!fs.existsSync(galleryPath)) {
    fs.mkdirSync(galleryPath, { recursive: true });
  }
  
  items.forEach(({ file, title }) => {
    const filePath = path.join(galleryPath, file);
    
    // Пропускаем, если файл уже существует
    if (fs.existsSync(filePath)) {
      console.log(`✓ Already exists: ${filePath}`);
      return;
    }
    
    const w = 800;
    const h = 600;
    const canvas = createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    
    switch (type) {
      case 'ai':
        createAIServiceImage(ctx, w, h, title);
        break;
      case 'poster':
        createPosterImage(ctx, w, h, title);
        break;
      case 'presentation':
        createPresentationImage(ctx, w, h, title);
        break;
      case 'marketplace':
        createMarketplaceImage(ctx, w, h, title);
        break;
      case 'research':
        createResearchImage(ctx, w, h, title);
        break;
    }
    
    fs.writeFileSync(filePath, canvas.toBuffer('image/png'));
    console.log(`✓ Created: ${filePath}`);
  });
});

console.log('\n✅ All gallery images generated!');