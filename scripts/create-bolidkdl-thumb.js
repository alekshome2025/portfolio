const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

const COLORS = {
  primary: '#2563EB',
  success: '#10B981',
  dark: '#1a1a2e',
  white: '#FFFFFF',
  text: '#1F2937'
};

const w = 80, h = 80;
const canvas = createCanvas(w, h);
const ctx = canvas.getContext('2d');

// Градиентный фон
const gradient = ctx.createLinearGradient(0, 0, w, h);
gradient.addColorStop(0, COLORS.primary);
gradient.addColorStop(1, COLORS.dark);
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, w, h);

// Круг для брендинга
ctx.fillStyle = COLORS.white;
ctx.beginPath();
ctx.arc(w / 2, h / 2, 28, 0, Math.PI * 2);
ctx.fill();

// Текст
ctx.fillStyle = COLORS.primary;
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.font = 'bold 14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
ctx.fillText('BKDL', w / 2, h / 2);

// Сохраняем
const basePath = 'C:\\Projects\\Портфолио\\portfolio\\public\\projects\\bolidkdl-inspector';
const filePath = path.join(basePath, 'thumb.png');
fs.writeFileSync(filePath, canvas.toBuffer('image/png'));
console.log('✓ Created thumb:', filePath);