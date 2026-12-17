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

// Функция для создания художественного херо-изображения
function createHeroImage(ctx, w, h, title, subtitle, projectId) {
  // Градиентный фон
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, COLORS.primary);
  gradient.addColorStop(1, COLORS.secondary);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  
  // Текст
  ctx.fillStyle = COLORS.white;
  ctx.textAlign = 'left';
  ctx.font = 'bold 36px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(title, 40, h / 2 + 15);
  ctx.font = '18px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fillText(subtitle, 40, h / 2 + 45);
  
  // Декоративные элементы
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  ctx.beginPath();
  ctx.arc(w - 60, 60, 30, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  ctx.beginPath();
  ctx.rect(w - 120, h - 100, 80, 40, 8);
  ctx.fill();
}

// Функция для создания превью (thumb)
function createThumbImage(ctx, w, h, projectId, title) {
  // Градиентный фон с оттенками
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  gradient.addColorStop(0, COLORS.dark);
  gradient.addColorStop(1, COLORS.dark);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
  
  // Круглое превью
  ctx.fillStyle = COLORS.white;
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, Math.min(w, h) / 2 - 10, 0, Math.PI * 2);
  ctx.clip();
  
  // Текст внутри круга
  ctx.fillStyle = COLORS.white;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  // Первые 2 буквы названия проекта
  const initials = projectId.split('-').map(p => p[0].toUpperCase()).join('');
  ctx.fillText(initials, w / 2, h / 2);
}

const projects = [
  { slug: 'ai-image-generation', title: 'AI Image Generation', desc: 'Генерация, реставрация, колоризация изображений' },
  { slug: 'poster-calendar', title: 'Poster & Calendar', desc: 'Дизайн печатной продукции, календарей, плакатов' },
  { slug: 'presentation-design', title: 'Presentation Design', desc: 'Презентации, pitch decks, визуализация' },
  { slug: 'marketplace-cards', title: 'Marketplace Cards', desc: 'Карточки товара для WB, Ozon, Amazon, Etsy' },
  { slug: 'article-research', title: 'Article Research', desc: 'Анализ тем, конкурентов, технологий' }
];

projects.forEach(({ slug, title, desc }) => {
  const basePath = path.join(__dirname, '../public/projects', slug);
  
  // Создаём hero изображение (800x450)
  const heroPath = path.join(basePath, 'hero.png');
  if (!fs.existsSync(heroPath)) {
    const w = 800, h = 450;
    const canvas = createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    createHeroImage(ctx, w, h, title, desc, slug);
    fs.writeFileSync(heroPath, canvas.toBuffer('image/png'));
    console.log(`✓ Created hero: ${heroPath}`);
  }
  
  // Создаём thumb изображение (80x80)
  const thumbPath = path.join(basePath, 'thumb.png');
  if (!fs.existsSync(thumbPath)) {
    const w = 80, h = 80;
    const canvas = createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    createThumbImage(ctx, w, h, slug, title);
    fs.writeFileSync(thumbPath, canvas.toBuffer('image/png'));
    console.log(`✓ Created thumb: ${thumbPath}`);
  }
});

console.log('\n✅ All service images generated!');