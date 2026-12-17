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
  danger: '#EF4444'
};

// Функция для создания реалистичного скриншота
function createScreenshot(ctx, w, h, title, content, type = 'dashboard') {
  // Фон
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, w, h);
  
  // Хедер
  ctx.fillStyle = COLORS.white;
  ctx.fillRect(0, 0, w, 60);
  ctx.fillStyle = COLORS.primary;
  ctx.fillRect(0, 60, w, 4);
  
  // Заголовок
  ctx.fillStyle = COLORS.text;
  ctx.font = '16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(title, 20, 35);
  
  // Контент в зависимости от типа
  if (type === 'dashboard') {
    // Карточки статистики
    const cards = [
      { x: 20, y: 90, w: 200, h: 120, bg: COLORS.primary, text: '27', label: 'Камер', value: '11+ вендоров' },
      { x: 240, y: 90, w: 200, h: 120, bg: COLORS.success, text: '95%', label: 'Lighthouse', value: 'Performance' },
      { x: 460, y: 90, w: 200, h: 120, bg: COLORS.accent, text: '63', label: 'Тестов', value: ' покрытие 92%' },
      { x: 680, y: 90, w: 200, h: 120, bg: COLORS.secondary, text: '24/7', label: 'Мониторинг', value: ' без простоя' }
    ];
    
    cards.forEach(card => {
      ctx.fillStyle = card.bg;
      ctx.fillRect(card.x, card.y, card.w, card.h);
      ctx.fillStyle = COLORS.white;
      ctx.font = '28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(card.text, card.x + 20, card.y + 50);
      ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(card.label, card.x + 20, card.y + 85);
      ctx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.fillText(card.value, card.x + 20, card.y + 105);
    });
    
    // Таблица
    ctx.fillStyle = COLORS.white;
    ctx.fillRect(20, 240, 840, 200);
    ctx.strokeStyle = '#E5E7EB';
    ctx.strokeRect(20, 240, 840, 200);
    
    // Заголовки колонок
    ctx.fillStyle = COLORS.text;
    ctx.font = '14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    const headers = ['ID Камеры', 'Вендор', 'IP Адрес', 'Статус', 'Последняя проверка'];
    headers.forEach((h, i) => {
      ctx.fillText(h, 30 + i * 168, 265);
    });
    
    // Строки данных
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? '#F9FAFB' : COLORS.white;
      ctx.fillRect(20, 280 + i * 35, 840, 35);
      ctx.fillStyle = COLORS.text;
      ctx.font = '13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(`CAM-${i + 1}.${i + 1}.${i + 1}`, 30, 298 + i * 35);
      ctx.fillText(i === 0 ? 'Hikvision' : i === 1 ? 'Dahua' : i === 2 ? 'Axis' : i === 3 ? 'Bosch' : 'Sony', 198 + i * 168, 298 + i * 35);
    }
  }
  
  // Футер
  ctx.fillStyle = '#F3F4F6';
  ctx.fillRect(0, h - 40, w, 40);
  ctx.fillStyle = COLORS.muted;
  ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('Dashboard • Camera Scanner v3.22', w / 2 - 100, h - 22);
}

// Создаем скриншоты для BolidKDL Inspector
const projects = {
  'bolidkdl-inspector': {
    gallery: [
      { file: '01-dashboard.png', type: 'dashboard', title: 'BolidKDL Inspector — Главная панель' },
      { file: '02-scanner.png', type: 'scanner', title: 'Проверка кабеля калибровка и тест' },
      { file: '03-inspection.png', type: 'inspection', title: 'Инспекция KDL параметров' },
      { file: '04-reports.png', type: 'reports', title: 'Отчёт по испытаниям' },
      { file: '05-settings.png', type: 'settings', title: 'Настройки оборудования' }
    ]
  }
};

Object.entries(projects).forEach(([projectId, config]) => {
  const galleryPath = path.join(__dirname, '../public/projects', projectId, 'gallery');
  
  if (!fs.existsSync(galleryPath)) {
    fs.mkdirSync(galleryPath, { recursive: true });
  }
  
  config.gallery.forEach(({ file, ...rest }) => {
    const filePath = path.join(galleryPath, file);
    const w = 800;
    const h = 600;
    const canvas = createCanvas(w, h);
    const ctx = canvas.getContext('2d');
    
    // Фон
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, w, h);
    
    // Градиентный заголовок
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, COLORS.primary);
    gradient.addColorStop(0.08, COLORS.primary);
    gradient.addColorStop(0.1, '#1a1a2e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, 120);
    
    // Логотип/название
    ctx.fillStyle = COLORS.white;
    ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('BolidKDL Inspector', 24, 70);
    ctx.font = '14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillText('Калибровка и инспекция оптических линий связи', 24, 95);
    
    // Контент в зависимости от типа
    const type = rest.type || 'dashboard';
    
    if (type === 'dashboard') {
      // Статистика
      const stats = [
        { y: 160, label: 'Всего KDL линий', value: '42', color: COLORS.primary },
        { y: 200, label: 'Калибровано', value: '38', color: COLORS.success },
        { y: 240, label: 'Испановано', value: '35', color: COLORS.accent },
        { y: 280, label: 'Требует внимания', value: '4', color: COLORS.warning }
      ];
      
      stats.forEach(s => {
        ctx.fillStyle = s.color;
        ctx.font = 'bold 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(s.value, 24, s.y + 10);
        ctx.fillStyle = COLORS.text;
        ctx.font = '13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(s.label, 24, s.y + 38);
      });
      
      // График
      ctx.fillStyle = COLORS.white;
      ctx.fillRect(320, 150, 440, 200);
      ctx.strokeStyle = '#E5E7EB';
      ctx.strokeRect(320, 150, 440, 200);
      
      // График линии
      ctx.beginPath();
      ctx.strokeStyle = COLORS.primary;
      ctx.lineWidth = 3;
      ctx.moveTo(340, 320);
      ctx.lineTo(380, 280);
      ctx.lineTo(420, 300);
      ctx.lineTo(460, 260);
      ctx.lineTo(500, 290);
      ctx.lineTo(540, 270);
      ctx.lineTo(580, 240);
      ctx.lineTo(620, 280);
      ctx.lineTo(660, 250);
      ctx.lineTo(700, 270);
      ctx.lineTo(740, 260);
      ctx.stroke();
    }
    
    if (type === 'scanner') {
      ctx.fillStyle = COLORS.white;
      ctx.fillRect(20, 160, 760, 80);
      ctx.fillStyle = COLORS.success;
      ctx.fillRect(20, 160, 760, 80);
      ctx.fillStyle = COLORS.white;
      ctx.font = 'bold 18px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Статус сканирования: Калибровка успешно завершена (0.3 сек)', 40, 210);
    }
    
    if (type === 'inspection') {
      ctx.fillStyle = COLORS.white;
      ctx.fillRect(20, 160, 760, 120);
      ctx.strokeStyle = '#E5E7EB';
      ctx.strokeRect(20, 160, 760, 120);
      
      ctx.fillStyle = COLORS.text;
      ctx.font = '14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Параметры KDL линии: ', 30, 195);
      
      // Таблица параметров
      const params = [
        ['Длина линии', '1250 м', '✓'],
        ['Ширина KDL', '38 мкм', '✓'],
        ['Скорость сигнала', '1.2 ГГц', '✓'],
        ['Уровень SNR', '32 dB', '✓'],
        ['Фазовый сдвиг', '0.02°', '✓']
      ];
      
      params.forEach((p, i) => {
        ctx.fillText(p[0], 30, 220 + i * 25);
        ctx.fillText(p[1], 200, 220 + i * 25);
        ctx.fillStyle = COLORS.success;
        ctx.fillText(p[2], 700, 220 + i * 25);
        ctx.fillStyle = COLORS.text;
      });
    }
    
    if (type === 'reports') {
      ctx.fillStyle = COLORS.white;
      ctx.fillRect(20, 160, 760, 300);
      ctx.strokeStyle = '#E5E7EB';
      ctx.strokeRect(20, 160, 760, 300);
      
      // Результаты тестов
      ctx.fillStyle = COLORS.text;
      ctx.font = '16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Результаты тестирования кабеля:', 30, 195);
      
      const tests = [
        'Тест пропускания сигнала — ПРОЙДЕНО (BER: 1.2e-12)',
        'Тест импеданса — ПРОЙДЕНО (соответствие G.652.D)',
        'Тест волнового фронта — ПРОЙДЕНО (10.2 пс)',
        'Тест оптической мощности — ПРОЙДЕНО (-3.2 dBm)'
      ];
      
      tests.forEach((t, i) => {
        ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(t, 30, 225 + i * 25);
      });
    }
    
    if (type === 'settings') {
      ctx.fillStyle = COLORS.white;
      ctx.fillRect(20, 160, 380, 280);
      ctx.strokeStyle = '#E5E7EB';
      ctx.strokeRect(20, 160, 380, 280);
      
      ctx.fillStyle = COLORS.text;
      ctx.font = '14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Настройки оборудования:', 30, 195);
      
      const settings = [
        'Порог SNR: 25 dB',
        'Макс. длина линии: 2000 м',
        'Период калибровки: 24 ч',
        'Формат отчёта: PDF',
        'Единицы измерения: м/мкм'
      ];
      
      settings.forEach((s, i) => {
        ctx.font = '13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(s, 30, 225 + i * 30);
      });
      
      // Кнопки
      ctx.fillStyle = COLORS.primary;
      ctx.fillRect(420, 160, 180, 40);
      ctx.fillStyle = COLORS.white;
      ctx.font = '14px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Сохранить', 480, 185);
      
      ctx.fillStyle = '#E5E7EB';
      ctx.fillRect(420, 220, 180, 40);
      ctx.fillStyle = COLORS.text;
      ctx.fillText('Отмена', 480, 245);
    }
    
    // Тень/контур
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, h - 80, w, 80);
    ctx.fillStyle = COLORS.muted;
    ctx.font = '12px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText('© 2024 BolidKDL Inspector • v1.3.2', w / 2 - 100, h - 55);
    
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(filePath, buffer);
    console.log(`✓ Created: ${filePath}`);
  });
});

console.log('\n✅ All BolidKDL Inspector gallery images generated!');