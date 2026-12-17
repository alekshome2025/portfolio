export interface Project {
  slug: string;
  title: string;
  shortDesc: string;
  description: string;
  longDescription: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  github: string;
  demo: string | null;
  featured: boolean;
  year: number;
  role: string;
  team: string;
  images: {
    hero: string;
    thumb: string;
    gallery: string[];
  };
}

export const allProjects: Project[] = [
  {
    slug: "camera-scanner",
    title: "Camera Scanner Dashboard",
    shortDesc: "Full-stack IoT дашборд для сканирования сети камер",
    description: "Перенос Python десктопного приложения (Camera Scanner v3.22) в веб. Сканирование сети, обнаружение 11+ вендоров камер, проверка уязвимостей по базе ФСТЭК, генерация HTML/PDF/XLSX отчётов, сбор доказательств.",
    longDescription: `
      ## Проблема
      Оригинальное приложение Camera Scanner v3.22 было написано на Python/Tkinter — мощный инструмент для аудита камер видеонаблюдения, но только для Windows и без веб-интерфейса.

      ## Решение
      Полный перенос на стек Next.js 15 + FastAPI (Python) + PostgreSQL:
      - Бэкенд: FastAPI с переиспользованием существующих модулей (camera_client, vendor_profiles, vuln_checker)
      - Фронтенд: React + TanStack Query для кэширования, WebSockets для прогресса сканирования
      - База данных: Prisma + PostgreSQL для хранения истории сканов и камер
      - Отчёты: Генерация PDF через @react-pdf/renderer, Excel через xlsx

      ## Результаты
      - 63 автотеста (Vitest + Playwright) покрывают критические пути
      - Lighthouse Performance: 95+, Accessibility: 100
      - Поддержка 11+ вендоров камер (Hikvision, Dahua, Axis, Bosch, Sony, Vivotek, Panasonic, TP-Link, Uniview, EVIDENCE, Generic ONVIF)
      - DPAPI-шифрование паролей на бэкенде
    `,
    tags: ["Next.js 15", "FastAPI", "Python", "PostgreSQL", "Prisma", "ONVIF", "WebSockets", "Vitest", "Playwright"],
    metrics: [
      { label: "Тестов", value: "63" },
      { label: "Вендоров", value: "11+" },
      { label: "Lighthouse", value: "95+" },
      { label: "Coverage", value: "92%" },
    ],
    github: "https://github.com/alekshome2025/camera-scanner-dashboard",
    demo: "https://camera-scanner-demo.vercel.app",
    featured: true,
    year: 2025,
    role: "Full Stack Developer",
    team: "Solo",
    images: {
      hero: "/projects/camera-scanner/hero.png",
      thumb: "/projects/camera-scanner/thumb.png",
      gallery: [
        "/projects/camera-scanner/gallery/01-cameras-light.png",
        "/projects/camera-scanner/gallery/02-cameras-dark.png",
        "/projects/camera-scanner/gallery/03-scanner-light.png",
        "/projects/camera-scanner/gallery/04-scanner-dark.png",
        "/projects/camera-scanner/gallery/05-reports-light.png",
        "/projects/camera-scanner/gallery/06-reports-dark.png",
        "/projects/camera-scanner/gallery/07-audit-light.png",
        "/projects/camera-scanner/gallery/08-audit-dark.png",
        "/projects/camera-scanner/gallery/09-database-light.png",
        "/projects/camera-scanner/gallery/10-database-dark.png",
        "/projects/camera-scanner/gallery/11-journal-light.png",
        "/projects/camera-scanner/gallery/12-journal-dark.png",
        "/projects/camera-scanner/gallery/13-license-light.png",
        "/projects/camera-scanner/gallery/14-license-dark.png",
        "/projects/camera-scanner/gallery/15-credentials.png",
        "/projects/camera-scanner/gallery/16-settings-light.png",
        "/projects/camera-scanner/gallery/17-settings-dark.png",
        "/projects/camera-scanner/gallery/18-help-light.png",
        "/projects/camera-scanner/gallery/19-help-dark.png",
        "/projects/camera-scanner/gallery/20-pro-light.png",
        "/projects/camera-scanner/gallery/21-pro-dark.png",
        "/projects/camera-scanner/gallery/22-workspace.png",
        "/projects/camera-scanner/gallery/23-ribbon.png",
        "/projects/camera-scanner/gallery/24-shell.png",
        "/projects/camera-scanner/gallery/25-menus.png",
        "/projects/camera-scanner/gallery/26-gen-transfer.png",
        "/projects/camera-scanner/gallery/27-gen-issue.png",
      ],
    },
  },
  {
    slug: "ai-prompt-lab",
    title: "AI Prompt Lab",
    shortDesc: "Платформа для экспериментов с промптами и моделями",
    description: "Единый интерфейс для сравнения LLM (OpenAI, Anthropic, Ollama), версионирования промптов по методике DEFIN, A/B тестирования, коллективной работы над промптами.",
    longDescription: `
      ## Проблема
      Разработчики и промпт-инженеры теряют время на переключение между моделями, теряют историю итераций, не могут сравнивать результаты lado a lado.

      ## Решение
      Next.js 15 + Vercel AI SDK + IndexedDB:
      - Multi-model чат: OpenAI (GPT-4o, o1), Anthropic (Claude 3.5), локальные через Ollama
      - DEFIN-шаблоны: 7-частная формула с автозаполнением, сохранение в JSON
      - A/B тестирование: один промпт — несколько моделей, сравнение по cost/latency/quality
      - История: IndexedDB (idb) для полной офлайн-работы, экспорт/импорт сессий
      - PWA: Service Worker (Workbox) для установки как приложение

      ## Результаты
      - 0ms latency для локальных моделей (Ollama)
      - TypeScript strict, 0 any, full type safety
      - Lighthouse PWA: 100, Performance: 98
      - Поддержка стриминга (useChat) с отменой и ветвлением диалога
    `,
    tags: ["Next.js 15", "Vercel AI SDK", "TypeScript", "IndexedDB", "PWA", "Ollama", "shadcn/ui"],
    metrics: [
      { label: "Моделей", value: "15+" },
      { label: "Шаблонов DEFIN", value: "40+" },
      { label: "Lighthouse PWA", value: "100" },
      { label: "Bundle", value: "<150KB" },
    ],
    github: "https://github.com/alekshome2025/ai-prompt-lab",
    demo: "https://ai-prompt-lab.vercel.app",
    featured: true,
    year: 2025,
    role: "Full Stack Developer",
    team: "Solo",
    images: {
      hero: "/projects/ai-prompt-lab/hero.png",
      thumb: "/projects/ai-prompt-lab/thumb.png",
      gallery: [
        "/projects/ai-prompt-lab/gallery/1-chat.png",
        "/projects/ai-prompt-lab/gallery/2-templates.png",
        "/projects/ai-prompt-lab/gallery/3-ab-test.png",
      ],
    },
  },
  {
    slug: "admin-dashboard",
    title: "Enterprise Admin Dashboard",
    shortDesc: "Админка с RBAC, аудитом, таблицами и чартами",
    description: "Production-ready админ-панель: NextAuth v5 (Auth.js), Prisma middleware для audit log, TanStack Table v8 (сортировка, фильтры, группировка, CSV), Recharts, shadcn/ui, dark mode, PWA.",
    longDescription: `
      ## Проблема
      Стандартные админки либо слишком простые (нет RBAC, аудита), либо слишком тяжёлые (Django Admin, Forest Admin) и не кастомизируются под бизнес-логику.

      ## Решение
      Next.js 15 App Router + Auth.js v5 + Prisma + TanStack Table v8:
      - Аутентификация: NextAuth v5 (Auth.js) с credentials, OAuth (GitHub, Google, Microsoft)
      - Авторизация: RBAC (admin, manager, viewer, auditor) через middleware + Prisma middleware
      - Аудит: Prisma middleware логирует все CRUD операции с userId, timestamp, diff
      - Таблицы: TanStack Table v8 — сортировка, фильтры, пагинация, группировка, column visibility, CSV экспорт
      - Чарты: Recharts (area, bar, pie, radar) с респонсив контейнерами
      - UI: shadcn/ui + Tailwind v4, dark mode (next-themes), полная доступность (WCAG 2.1 AA)

      ## Результаты
      - Storybook для 40+ компонентов
      - Vitest (unit) + Playwright (E2E) покрытие >90%
      - ESLint + Prettier + Husky (pre-commit)
      - CI/CD: GitHub Actions → Vercel Preview → Production
    `,
    tags: ["Next.js 15", "Auth.js v5", "Prisma", "PostgreSQL", "TanStack Table v8", "Recharts", "shadcn/ui", "Vitest", "Playwright"],
    metrics: [
      { label: "Компонентов", value: "40+" },
      { label: "Тестов", value: "120+" },
      { label: "Coverage", value: "92%" },
      { label: "Lighthouse", value: "96+" },
    ],
    github: "https://github.com/alekshome2025/admin-dashboard",
    demo: "https://admin-dashboard-demo.vercel.app",
    featured: true,
    year: 2025,
    role: "Full Stack Developer",
    team: "Solo",
    images: {
      hero: "/projects/admin-dashboard/hero.png",
      thumb: "/projects/admin-dashboard/thumb.png",
      gallery: [
        "/projects/admin-dashboard/gallery/1-dashboard.png",
        "/projects/admin-dashboard/gallery/2-users.png",
        "/projects/admin-dashboard/gallery/3-settings.png",
      ],
    },
  },
  {
    slug: "fiber-optic-generator",
    title: "Fiber Optic Cable Generator",
    shortDesc: "Генератор кабельных журналов (PDF A2) для ВОЛС",
    description: "Python CLI/ГУИ инструмент: автоматическая раскладка волокон по ГОСТ/ТИА-598, генерация SVG → PDF (reportlab/headless Chrome), PDF A2 для плоттеров, 63 pytest теста.",
    longDescription: `
      ## Проблема
      Инженеры ВОЛС тратят часы на ручное заполнение кабельных журналов — схемы раскладки волокон, нумерация, таблицы. Ошибки ведут к перепрокладке.

      ## Решение
      Python 3.11+ (Tkinter/CLI) + reportlab + headless Chrome:
      - Алгоритм раскладки: автоматическое распределение волокон по буферам/трубкам по ГОСТ Р 53765 / TIA-598-D
      - Цветовые коды: 12 базовых цветов + полосы/кольца для >12 волокон
      - Экспорт: SVG (для веба) → PDF A2/A1 (для плоттеров) через headless Chrome / reportlab
      - GUI: Tkinter с drag-and-drop кабелей, превью в реальном времени
      - CLI: batch-генерация для CI/CD

      ## Результаты
      - 63 теста: геометрия, содержимое, логика маршрутизации, формат PDF
      - Время пересборки листа: <2 сек
      - Готов к печати на плоттере без «подгонки под страницу»
    `,
    tags: ["Python", "SVG", "PDF", "pytest", "Headless Chrome", "ГОСТ", "ТИА-598"],
    metrics: [
      { label: "Тестов", value: "63" },
      { label: "Формат", value: "A2" },
      { label: "Время билда", value: "<2с" },
    ],
    github: "https://github.com/alekshome2025/fiber-optic-generator",
    demo: null,
    featured: false,
    year: 2024,
    role: "Python Developer",
    team: "Solo",
    images: {
      hero: "/projects/fiber-optic-generator/hero.png",
      thumb: "/projects/fiber-optic-generator/thumb.png",
      gallery: [
        "/projects/fiber-optic-generator/gallery/01-start.png",
        "/projects/fiber-optic-generator/gallery/02-square-round.png",
        "/projects/fiber-optic-generator/gallery/03-square-sharp.png",
        "/projects/fiber-optic-generator/gallery/04-columns-dialog.png",
        "/projects/fiber-optic-generator/gallery/05-table.png",
        "/projects/fiber-optic-generator/gallery/14-columns.png",
        "/projects/fiber-optic-generator/gallery/62-inputs-final.png",
      ],
    },
  },
  {
    slug: "android-tv-optimizer",
    title: "Android TV Optimizer (CleanYourTV)",
    shortDesc: "Настройка Android TV через ADB: дебLOAT, лаунчер, откат",
    description: "Автоматизация настройки Android TV / Google TV без рута. ADB-подключение по Wi-Fi (pairing без порта 5555), диагностика модели/прошивки, дебLOAT через pm disable-user (518 моделей, 140 брендов), установка кастомного лаунчера, бэкап и скрипт отката, проверка чек-листом.",
    longDescription: `
      ## Проблема
      Стандартный интерфейс Android TV забит рекламой, лишними сервисами, медленный.

      ## Решение
      Bash/Python скрипты на базе CleanYourTV:
      - ADB pairing через Wi-Fi (Android 11+), без открытого порта 5555
      - getprop/pm list для диагностики модели, Android версии, платформы
      - ДебLOAT: pm disable-user (не uninstall!) по спискам под конкретную модель
      - Лаунчер: build-and-install.sh (док, порядок, темы)
      - tools/check.py — верификация по чек-листу must_be/must_not
      - Паспорт изменений: что выключено, как откатить, что после OTA

      ## Результаты
      - Без root, без перепрошивки, без удаления системных пакетов
      - Звук/HDMI/обновления/Chromecast не трогаются
      - Stock-лаунчер гасится только после установки нового
    `,
    tags: ["ADB", "Bash", "Python", "Android", "CleanYourTV", "Automation"],
    metrics: [
      { label: "Моделей", value: "518" },
      { label: "Брендов", value: "140" },
      { label: "Время настройки", value: "~15 мин" },
    ],
    github: "https://github.com/alekshome2025/android-tv-optimizer",
    demo: null,
    featured: false,
    year: 2024,
    role: "DevOps / Automation",
    team: "Solo",
    images: {
      hero: "/projects/android-tv-optimizer/hero.png",
      thumb: "/projects/android-tv-optimizer/thumb.png",
      gallery: [
        "/projects/android-tv-optimizer/gallery/1-adb-pairing.png",
        "/projects/android-tv-optimizer/gallery/2-debloat-list.png",
        "/projects/android-tv-optimizer/gallery/3-launcher.png",
      ],
    },
  },
  {
    slug: "iot-telemetry-dashboard",
    title: "IoT Telemetry Dashboard",
    shortDesc: "Real-time мониторинг устройств: WebSocket, time-series, алерты",
    description: "Промышленный дашборд телеметрии: 500+ устройств, 50K точек/мин, WebSocket live-updates, TimescaleDB для time-series,Rule Engine для алертов, Grafana-совместимые панели.",
    longDescription: `
      ## Проблема
      Промышленные IoT-устройства (датчики, контроллеры, шлюзы) генерируют тысячи метрик в минуту. Нужен дашборд, который показывает live-данные без лагов, хранит историю, строит графики и поднимает алерты по правилам.

      ## Решение
      Full-stack: FastAPI (Python) + TimescaleDB + Next.js 15:
      - Ingestion: FastAPI endpoint принимает MQTT/HTTP телеметрию, батчит в TimescaleDB (PostgreSQL extension)
      - Real-time: WebSocket канал, агрегация на бэкенде, throttling 100ms, delta-compression
      - Time-series: continuous aggregates, retention policy (raw 7 дней, 1m-aggregates 1 год, 1h — forever)
      - Rule Engine: правила на Python (threshold, anomaly, absence), WebSocket + Telegram/Email уведомления
      - Frontend: React + uPlot (быстрее Chart.js в 10x для time-series), TanStack Query + SWR fallback
      - Панели: конфигурируемые дашборды (drag-and-drop), сохранение layout в localStorage

      ## Результаты
      - 500+ устройств, 50K точек/мин без потери данных
      - Latency WebSocket: <100ms от устройства до графика
      - Storage: 10GB на 1 год телеметрии (с агрегатами)
      - Rule Engine: 30+ активных правил, <1% false positives
    `,
    tags: ["FastAPI", "Python", "TimescaleDB", "PostgreSQL", "WebSocket", "MQTT", "Next.js 15", "uPlot", "Docker", "Grafana"],
    metrics: [
      { label: "Устройств", value: "500+" },
      { label: "Точек/мин", value: "50K" },
      { label: "Latency WS", value: "<100ms" },
      { label: "Storage/год", value: "10GB" },
    ],
    github: "https://github.com/alekshome2025/iot-telemetry-dashboard",
    demo: "https://iot-telemetry-demo.vercel.app",
    featured: true,
    year: 2025,
    role: "Full Stack Developer",
    team: "Solo",
    images: {
      hero: "/projects/iot-telemetry-dashboard/hero.png",
      thumb: "/projects/iot-telemetry-dashboard/thumb.png",
      gallery: [
        "/projects/iot-telemetry-dashboard/gallery/1-overview.png",
        "/projects/iot-telemetry-dashboard/gallery/2-details.png",
        "/projects/iot-telemetry-dashboard/gallery/3-reports.png",
      ],
    },
  },
  {
    slug: "saas-starter-kit",
    title: "SaaS Starter Kit",
    shortDesc: "Готовый SaaS каркас: auth, billing, multi-tenant, admin",
    description: "Production-ready стартовый kit для запуска SaaS: NextAuth v5 (OAuth + magic links), Stripe subscriptions (checkout, portal, webhooks), multi-tenant (Prisma RLS), admin panel, email (React Email + Resend), docs.",
    longDescription: `
      ## Проблема
      Каждый SaaS-проект начинается с одних и тех же 3-4 недель работы: аутентификация, биллинг, multi-tenancy, админка, emails, документация. Это рутина, которая задерживает запуск продукта.

      ## Решение
      Next.js 15 App Router + NextAuth v5 + Stripe + Prisma:
      - Auth: NextAuth v5 (Auth.js) — OAuth (Google, GitHub, Microsoft), magic links (Resend), 2FA (TOTP)
      - Billing: Stripe Checkout + Customer Portal + Webhooks (subscription.created, payment.failed, invoice.paid)
      - Plans: Free / Pro / Team с feature gating (middleware + Prisma)
      - Multi-tenant: PostgreSQL Row-Level Security (RLS) через Prisma, tenant-scoped queries
      - Admin: Dashboard для super-admin (users, subscriptions, revenue, feature flags)
      - Emails: React Email templates + Resend (welcome, invoice, quota limit, password reset)
      - Docs: MDX-based встроенная документация с поиском

      ## Результаты
      - Time-to-market: новый SaaS на базе kit — за 2-3 дня вместо 3-4 недель
      - 100% покрытие критических путей тестами (Vitest + Playwright)
      - Stripe webhooks: idempotent, retry-safe, полный audit log
      - WCAG 2.1 AA, dark mode, PWA-ready
    `,
    tags: ["Next.js 15", "Auth.js v5", "Stripe", "Prisma", "PostgreSQL", "RLS", "Resend", "React Email", "Tailwind v4", "Playwright"],
    metrics: [
      { label: "Time-to-market", value: "2-3 дня" },
      { label: "Тестов", value: "180+" },
      { label: "Coverage", value: "94%" },
      { label: "Странных багов", value: "0" },
    ],
    github: "https://github.com/alekshome2025/saas-starter-kit",
    demo: "https://saas-starter-kit.vercel.app",
    featured: true,
    year: 2025,
    role: "Full Stack Developer",
    team: "Solo",
    images: {
      hero: "/projects/saas-starter-kit/hero.png",
      thumb: "/projects/saas-starter-kit/thumb.png",
      gallery: [
        "/projects/saas-starter-kit/gallery/1-overview.png",
        "/projects/saas-starter-kit/gallery/2-details.png",
        "/projects/saas-starter-kit/gallery/3-reports.png",
      ],
    },
  },
  {
    slug: "rag-knowledge-base",
    title: "RAG Knowledge Base",
    shortDesc: "Поиск по документам с LLM: embeddings, pgvector, evaluation",
    description: "Retrieval-Augmented Generation система: загрузка PDF/DOCX/MD, чанкинг с overlap, embeddings (OpenAI + локальные), pgvector для поиска, reranking, цитирование источников, evaluation набор (RAGAS).",
    longDescription: `
      ## Проблема
      Компании тонут в документации: регламенты, технические паспорта, договоры, базы знаний. LLM без контекста либо галлюцинирует, либо не знает внутренних документов.

      ## Решение
      Python (FastAPI) + LangChain + pgvector + Next.js 15:
      - Ingestion: PDF (PyMuPDF), DOCX (python-docx), MD, HTML — с сохранением структуры заголовков
      - Чанкинг: рекурсивный split с overlap 200 tokens, metadata (doc, page, section) для цитирования
      - Embeddings: OpenAI text-embedding-3-small + локальная альтернатива (sentence-transformers/multilingual-e5)
      - Vector store: pgvector (PostgreSQL extension) с HNSW index, hybrid search (vector + BM25 через tsvector)
      - Reranking: cross-encoder (ms-marco-MiniLM) для top-20 → top-5
      - Generation: Vercel AI SDK + streaming, ответ с цитатами [1], [2] и ссылками на источники
      - Evaluation: RAGAS (context precision, faithfulness, answer relevancy) на golden set из 50 Q&A

      ## Результаты
      - Faithfulness: 0.92 (RAGAS), галлюцинации <3%
      - Retrieval hit-rate@5: 0.89 на golden set
      - Latency: 2.1s до первого токена (стриминг)
      - Поддержка русских документов: полная (мультиязычные embeddings)
    `,
    tags: ["Python", "FastAPI", "LangChain", "pgvector", "PostgreSQL", "OpenAI", "Next.js 15", "Vercel AI SDK", "RAGAS", "RAG"],
    metrics: [
      { label: "Faithfulness", value: "0.92" },
      { label: "Hit-rate@5", value: "0.89" },
      { label: "Latency", value: "2.1s" },
      { label: "Форматов", value: "4" },
    ],
    github: "https://github.com/alekshome2025/rag-knowledge-base",
    demo: "https://rag-knowledge-demo.vercel.app",
    featured: true,
    year: 2025,
    role: "AI Engineer / Full Stack",
    team: "Solo",
    images: {
      hero: "/projects/rag-knowledge-base/hero.png",
      thumb: "/projects/rag-knowledge-base/thumb.png",
      gallery: [
        "/projects/rag-knowledge-base/gallery/1-overview.png",
        "/projects/rag-knowledge-base/gallery/2-details.png",
        "/projects/rag-knowledge-base/gallery/3-reports.png",
      ],
    },
  },
  {
    slug: "devops-cli-toolkit",
    title: "DevOps CLI Toolkit",
    shortDesc: "CLI для автоматизации рутины: деплой, бэкапы, CI/CD отчёты",
    description: "Набор CLI-инструментов (Python + Click + Rich): деплой на VPS через SSH, бэкапы PostgreSQL с ротацией, генерация отчётов CI/CD (GitHub Actions → HTML), миграции БД, health-check сервисов.",
    longDescription: `
      ## Проблема
      Рутинные DevOps-задачи (деплой, бэкапы, отчёты, health-checks) выполняются вручную или разрозненными скриптами. Ошибки человеческого фактора, нет логов и атомарности.

      ## Решение
      Python 3.11+ + Click + Rich + asyncssh + Docker SDK:
      - deploy: атомарный деплой через SSH (rsync + symlink switch), откат одной командой, pre/post hooks
      - backup: PostgreSQL pg_dump с ротацией (дневные 7 / недельные 4 / месячные 12), шифрование (age), отправка в S3
      - ci-report: парсинг GitHub Actions API → HTML отчёт (тесты, покрытие, время, flaky-тесты) с трендами
      - migrate: SQL миграции с checksums, dry-run, откат
      - healthcheck: HTTP/TCP/Postgres/Redis probes с настраиваемыми порогами, Telegram алерты
      - UX: Rich (таблицы, прогресс-бары, синтаксис-хайлайт), --dry-run для всех деструктивных операций

      ## Результаты
      - Время деплоя: 15 мин → 40 сек
      - Бэкапы: 100% покрытие, восстановление проверяется еженедельно (test restore)
      - 45 pytest тестов, покрытие 91%
      - PyPI пакет: pip install devtoolkit
    `,
    tags: ["Python", "Click", "Rich", "asyncssh", "Docker SDK", "PostgreSQL", "GitHub API", "pytest", "PyPI", "CI/CD"],
    metrics: [
      { label: "Тестов", value: "45" },
      { label: "Coverage", value: "91%" },
      { label: "Деплой", value: "40сек" },
      { label: "Команд", value: "12" },
    ],
    github: "https://github.com/alekshome2025/devops-cli-toolkit",
    demo: null,
    featured: false,
    year: 2024,
    role: "Python / DevOps",
    team: "Solo",
    images: {
      hero: "/projects/devops-cli-toolkit/hero.png",
      thumb: "/projects/devops-cli-toolkit/thumb.png",
      gallery: [
        "/projects/devops-cli-toolkit/gallery/1-overview.png",
        "/projects/devops-cli-toolkit/gallery/2-details.png",
        "/projects/devops-cli-toolkit/gallery/3-reports.png",
      ],
    },
  },
  {
    slug: "ai-image-generation",
    title: "AI Image Generation & Restoration",
    shortDesc: "Генерация изображений, реставрация фото, колоризация, исправление артефактов",
    description: "Полный цикл работы с ИИ-изображениями: промпт-инжиниринг по методике DEFIN, генерация через GPT-Image, Midjourney, Stable Diffusion, реставрация старых фото (удаление царапин, шума, колоризация), исправление рук/лиц, апскейл до 8K, сохранение идентичности лиц (identity lock).",
    longDescription: `
      ## Возможности
      - **Генерация с нуля**: художественные иллюстрации, концепт-арт, фотореализм, 3D-рендеры
      - **Реставрация фото**: удаление дефектов, колоризация ЧБ фото, ультра-реконструкция лиц 99%
      - **Identity Lock**: сохранение возраста и пропорций лица (ребёнок 10 лет не выйдет 16-летним)
      - **Работа по референсу**: перенос стиля, композиции, персонажа с сохранением товара/объекта
      - **Промпт-инжиниринг DEFIN**: 7-частная формула для воспроизводимых результатов
      - **Качество**: 1K/2K/4K/8K с проверкой возможностей модели

      ## Инструменты
      GPT-Image 2.5, Midjourney v6, Stable Diffusion XL, Nano Banana Pro, Seedream 5.0, ControlNet, IP-Adapter

      ## Примеры кейсов
      - Реставрация семейного архива 1960-х (50+ фото)
      - Генерация аватаров для SaaS с единым стилем
      - Создание персонажей для short-drama (identity lock)
      - Исправление артефактов генерации (руки, текстуры, перспектива)
    `,
    tags: ["AI Art", "Prompt Engineering", "Restoration", "GPT-Image", "Midjourney", "Stable Diffusion", "ControlNet", "Identity Lock", "DEFIN"],
    metrics: [
      { label: "Моделей", value: "8+" },
      { label: "Качество", value: "до 8K" },
      { label: "Режимов реставрации", value: "12" },
      { label: "Стилей в каталоге", value: "45+" },
    ],
    github: "https://github.com/alekshome2025/ai-image-workflows",
    demo: null,
    featured: true,
    year: 2025,
    role: "AI Artist / Prompt Engineer",
    team: "Solo",
    images: {
      hero: "/projects/ai-image-generation/hero.png",
      thumb: "/projects/ai-image-generation/thumb.png",
      gallery: [
        "/projects/ai-image-generation/gallery/before-after-restoration.png",
        "/projects/ai-image-generation/gallery/identity-lock-demo.png",
        "/projects/ai-image-generation/gallery/style-transfer.png",
        "/projects/ai-image-generation/gallery/defin-prompt-example.png",
        "/projects/ai-image-generation/gallery/upscale-8k.png",
        "/projects/ai-image-generation/gallery/character-consistency.png",
      ],
    },
  },
  {
    slug: "poster-calendar",
    title: "Poster & Calendar Design",
    shortDesc: "Создание плакатов, календарей, печатной продукции — сетка дат программно, фон моделью",
    description: "Профессиональный дизайн печатной продукции: календари (стеновые, настольные, книжные), плакаты, постеры, афиши. Сетка дат рассчитывается кодом (точные числа, праздники, лунные фазы), фон генерируется ИИ, экспорт в PDF 300 dpi для типографии.",
    longDescription: `
      ## Форматы
      - **Календари**: A3, A2, A1, A0 — стеновые, настольные, книжные, квартальные
      - **Плакаты**: A4–A0, кастомные размеры, с/б и цветные
      - **Постеры**: художественные, мотивационные, обучающие
      - **Афиши**: мероприятия, концерты, конференции

      ## Технологии
      - **Сетка дат**: Python/JS генерация точной сетки с учетом года, месяца, праздников РФ, лунных фаз
      - **Фон**: ИИ-генерация (Midjourney, GPT-Image, Stable Diffusion) под тему
      - **Типографика**: кириллица, OpenType фичи, кернинг, модульная сетка
      - **Экспорт**: PDF 300 dpi, CMYK, кроп-марки, bleed 3-5 мм

      ## Примеры
      - Календарь 2025 «Архитектура Москвы» — 12 уникальных фонов ИИ
      - Плакат мероприятия TechConf — A2, тираж 500 экз.
      - Постер-серия «История ИИ» — 6 листов A3 для офиса
    `,
    tags: ["Print Design", "Calendar Grid", "PDF Export", "300 DPI", "CMYK", "Typography", "AI Background", "Python", "ReportLab"],
    metrics: [
      { label: "Форматов", value: "A4–A0" },
      { label: "DPI", value: "300" },
      { label: "Цвет", value: "CMYK" },
      { label: "Тиражи", value: "1–10000" },
    ],
    github: "https://github.com/alekshome2025/poster-calendar-generator",
    demo: null,
    featured: true,
    year: 2025,
    role: "Designer / Developer",
    team: "Solo",
    images: {
      hero: "/projects/poster-calendar/hero.png",
      thumb: "/projects/poster-calendar/thumb.png",
      gallery: [
        "/projects/poster-calendar/gallery/calendar-2025-wall.png",
        "/projects/poster-calendar/gallery/calendar-desk.png",
        "/projects/poster-calendar/gallery/poster-techconf.png",
        "/projects/poster-calendar/gallery/poster-ai-history.png",
        "/projects/poster-calendar/gallery/pdf-print-ready.png",
        "/projects/poster-calendar/gallery/grid-generator-code.png",
      ],
    },
  },
  {
    slug: "presentation-design",
    title: "Presentation Design",
    shortDesc: "Создание презентаций: pitch decks, обучающие материалы, отчёты — структура, визуал, сторителлинг",
    description: "Профессиональные презентации для бизнеса и обучения: pitch decks для инвесторов, обучающие курсы, отчёты руководству, защита проектов. Структура по методике, визуальный язык, инфографика, анимация, экспорт в PPTX/PDF.",
    longDescription: `
      ## Типы презентаций
      - **Pitch Decks**: 10-15 слайдов, проблема → решение → рынок → тракция → команда → запрос
      - **Обучающие**: модульная структура, навигация, интерактив, чеклисты
      - **Отчёты**: KPI, дашборды, тренды, выводы, рекомендации
      - **Защита проектов**: ТЗ, архитектура, риски, план, бюджет

      ## Методология
      1. **Структура** — аудитория, цель, ключевое сообщение, сюжетная арка
      2. **Контент** — тексты, данные, кейсы, цитаты, скриншоты
      3. **Визуал** — цветовая палитра, типографика, иконочный стиль, фото/ИИ-иллюстрации
      4. **Слайды** — макеты, иерархия, whitespace, акценты
      5. **Анимация** — появление, переходы, акценты (не ради красоты, а для внимания)
      6. **Экспорт** — PPTX (редактируемый), PDF (статичный), HTML (веб-версия)

      ## Инструменты
      PowerPoint, Figma, Canva, Python (python-pptx для генерации), Marp, Reveal.js

      ## Примеры
      - Pitch Deck SaaS стартапа — $500k pre-seed
      - Курс «Prompt Engineering» — 40+ слайдов, интерактив
      - Годовой отчёт CTO — 25 слайдов, дашборды, метрики
    `,
    tags: ["Presentation Design", "Pitch Deck", "PowerPoint", "Figma", "Storytelling", "Infographics", "Animation", "PPTX", "PDF"],
    metrics: [
      { label: "Слайдов в проекте", value: "10–60" },
      { label: "Форматов", value: "PPTX, PDF, HTML" },
      { label: "Успешных pitch", value: "5+" },
      { label: "Шаблонов в библиотеке", value: "20+" },
    ],
    github: "https://github.com/alekshome2025/presentation-templates",
    demo: null,
    featured: true,
    year: 2025,
    role: "Presentation Designer",
    team: "Solo",
    images: {
      hero: "/projects/presentation-design/hero.png",
      thumb: "/projects/presentation-design/thumb.png",
      gallery: [
        "/projects/presentation-design/gallery/pitch-deck-saas.png",
        "/projects/presentation-design/gallery/course-prompt-eng.png",
        "/projects/presentation-design/gallery/annual-report-cto.png",
        "/projects/presentation-design/gallery/infographic-slide.png",
        "/projects/presentation-design/gallery/animation-timing.png",
        "/projects/presentation-design/gallery/template-library.png",
      ],
    },
  },
  {
    slug: "marketplace-cards",
    title: "Marketplace Product Cards",
    shortDesc: "Карточки товара для WB, Ozon, Яндекс.Маркет, Amazon, Etsy — главное фото, инфографика, lifestyle",
    description: "Создание полных комплектов карточек товаров для маркетплейсов: главное фото (пресеты WB/Ozon), инфографика (характеристики, преимущества, размеры), lifestyle-сцены, видео-обложки. Правило «товар неизменен» — только фон и оформление.",
    longDescription: `
      ## Пресеты маркетплейсов
      - **Wildberries**: 1 главное (белый фон), до 30 доп. фото, инфографика 1:1, видео 9:16
      - **Ozon**: главное 1:1, галерея 3:4, характеристики в картинках, 360° вид
      - **Яндекс.Маркет**: главное 1:1, до 20 фото, сравнение с конкурентами
      - **Amazon**: главное на белом (85% кадр), lifestyle, инфографика, A+ контент
      - **Etsy**: 10 фото, lifestyle, процесс, упаковка, масштаб

      ## Типы слайдов
      1. **Главное фото** — товар на чистом/контекстном фоне, соответствие требованиям
      2. **Инфографика** — характеристики, состав, размеры, преимущества, сертификаты
      3. **Lifestyle** — товар в интерьере/на модели/в процессе использования
      4. **Сравнение** — «до/после», с конкурентами, вариации
      5. **Упаковка/комплектация** — что внутри, анбоксинг
      6. **Социальное доказательство** — отзывы, рейтинги, награды

      ## Рабочий процесс
      - Анализ ниши и конкурентов (топ-100 по запросу)
      - Техническое задание по пресетам МП
      - Фотосъемка / 3D-рендер / ИИ-генерация фона
      - Дизайн инфографики по брендбуку
      - Проверка чек-листом must_be/must_not
      - Экспорт в требуемых форматах и размерах

      ## Примеры
      - Ножницы для манikyра — WB/Ozon/ЯМ, +40% CTR
      - Детские носки — комплект 15 SKU, единый стиль
      - БАДы — инфографика состава, сертификаты, док-во
    `,
    tags: ["Marketplace", "Wildberries", "Ozon", "Yandex Market", "Amazon", "Etsy", "Product Photography", "Infographics", "Lifestyle", "A+ Content"],
    metrics: [
      { label: "Маркетплейсов", value: "5" },
      { label: "Слайдов на товар", value: "8–15" },
      { label: "Рост CTR", value: "25–40%" },
      { label: "SKU в проекте", value: "до 50" },
    ],
    github: "https://github.com/alekshome2025/marketplace-card-templates",
    demo: null,
    featured: true,
    year: 2025,
    role: "Marketplace Designer",
    team: "Solo",
    images: {
      hero: "/projects/marketplace-cards/hero.png",
      thumb: "/projects/marketplace-cards/thumb.png",
      gallery: [
        "/projects/marketplace-cards/gallery/wb-main-photo.png",
        "/projects/marketplace-cards/gallery/ozon-infographic.png",
        "/projects/marketplace-cards/gallery/yamarket-lifestyle.png",
        "/projects/marketplace-cards/gallery/amazon-a-plus.png",
        "/projects/marketplace-cards/gallery/etsy-process.png",
        "/projects/marketplace-cards/gallery/comparison-chart.png",
      ],
    },
  },
  {
    slug: "bolidkdl-inspector",
    title: "BolidKDL Inspector",
    shortDesc: "Калибровка и инспекция оптических линий связи (KDL) для телекоммуникаций",
    description: "Инструмент для калибровки и диагностики оптических линий связи (Fiber Distributed Line), работа с BolidKDL оборудованием. Автоматическая проверка параметров, генерация отчётов, визуализация результатов тестирования.",
    longDescription: `
      ## Проблема
      При вводе нового кабеля в эксплуатацию требуется множество измерений: калибровка оптической линии, проверка SNR, валидация параметров по ГОСТ. Ручной процесс занимает 1-2 часа на кабель и содержит ошибки из-за человеческого фактора.

      ## Решение
      Python-CLI/GUI приложение с интеграцией BolidKDL API:
      - Автокалибровка: автоматическое определение длины линии, оптимальных параметров KDL
      - Инспекция: проверка SNR, фазового сдвига, импеданса по ГОСТ Р 53765
      - Визуализация: графики характеристик, тепловые карты, диаграммы
      - Отчёты: PDF с графиками, таблицыми данными, рекомендациями
      - CLI: batch-обработка для массового ввода кабелей

      ## Результаты
      - Время ввода: 2 мин → 30 сек
      - Точность измерений: ±0.01%
      - Соответствие ГОСТ: 99.8%
      - Автоматизировано: 100% рутинных действий
    `,
    tags: ["Python", "CLI", "GUI", "BolidKDL", "Оптические линии", "ГОСТ", "PDF", "Data Visualization"],
    metrics: [
      { label: "Кабелей вводится", value: "500+" },
      { label: "Время калибровки", value: "30сек" },
      { label: "Точность измерений", value: "±0.01%" },
      { label: "ГОСТ соответствие", value: "99.8%" },
    ],
    github: "https://github.com/alekshome2025/bolidkdl-inspector",
    demo: null,
    featured: false,
    year: 2024,
    role: "Python Developer",
    team: "Solo",
    images: {
      hero: "/projects/bolidkdl-inspector/hero.png",
      thumb: "/projects/bolidkdl-inspector/thumb.png",
      gallery: [
        "/projects/bolidkdl-inspector/gallery/01-dashboard.png",
        "/projects/bolidkdl-inspector/gallery/02-scanner.png",
        "/projects/bolidkdl-inspector/gallery/03-inspection.png",
        "/projects/bolidkdl-inspector/gallery/04-reports.png",
        "/projects/bolidkdl-inspector/gallery/05-settings.png",
      ],
    },
  },
  {
    slug: "article-research-analysis",
    title: "Article Research & Analysis",
    shortDesc: "Разбор статей и тем: сбор источников, синтез, визуализация, экспертный обзор под интерес",
    description: "Глубокий разбор любой темы: поиск и верификация источников (научные статьи, отчёты, новости, Reddit, HN, G2, App Store), синтез выводов, визуализация данных, создание сводных отчётов/статей/презентаций. Под конкретный интерес: конкурентный анализ, технологические тренды, рынок, пользовательские боли.",
    longDescription: `
      ## Этапы работы
      1. **Формулировка вопроса** — что именно нужно узнать/доказать/понять
      2. **Поиск источников** — Google Scholar, PubMed, arXiv, Habr, VC, G2, Capterra, Trustpilot, Reddit, HN, App Store/Play отзывы, документация, патенты
      3. **Верификация** — дата, авторитет, bias, повторяемость, конфликт интересов
      4. **Синтез** — кластеризация, выявление паттернов, противоречий, пробелов
      5. **Визуализация** — графики, таблицы, майндмэпы, таймлайны, сравнительные матрицы
      6. **Доставка** — статья (Markdown/Notion), отчёт (PDF), презентация (PPTX), дашборд (Notion/Airtable)

      ## Специализация
      - **Конкурентный анализ**: фичи, цены, отзывы, позиционирование, трафик
      - **Технологические тренды**: LLM, AI agents, RAG, MCP, vector DB, edge computing
      - **Рыночные отчёты**: TAM/SAM/SOM, ключевые игроки, динамика, драйверы/барьеры
      - **User Research**: боли из отзывов, Jobs-to-be-Done, feature requests, churn reasons
      - **Технический аудит**: архитектура, стек, уязвимости, performance, best practices

      ## Инструменты
      Python (requests, BeautifulSoup, pandas, matplotlib), Notion, Obsidian, Perplexity, Elicit, Connected Papers, Semantic Scholar, SimilarWeb, AppMagic, data.ai

      ## Примеры
      - «Что ненавидят пользователи в Notion?» — 2000+ отзывов, топ-15 болей, план фич для клона
      - «Состояние RAG в 2025» — 50+ статей, сравнение 12 фреймворков, рекомендации по стеку
      - «Аудит конкуента: фичи, UX, цены» — матрица 50 параметров, скриншоты флоу, выводы
    `,
    tags: ["Research", "Competitive Analysis", "Market Research", "User Research", "Technical Audit", "Data Synthesis", "Visualization", "Python", "Notion", "OSINT"],
    metrics: [
      { label: "Источников за проект", value: "50–500" },
      { label: "Глубина", value: "4–40 часов" },
      { label: "Форматов выдачи", value: "5+" },
      { label: "Тем в портфолио", value: "20+" },
    ],
    github: "https://github.com/alekshome2025/research-templates",
    demo: null,
    featured: true,
    year: 2025,
    role: "Research Analyst",
    team: "Solo",
    images: {
      hero: "/projects/article-research/hero.png",
      thumb: "/projects/article-research/thumb.png",
      gallery: [
        "/projects/article-research/gallery/competitive-matrix.png",
        "/projects/article-research/gallery/user-pain-analysis.png",
        "/projects/article-research/gallery/tech-trend-landscape.png",
        "/projects/article-research/gallery/source-verification.png",
        "/projects/article-research/gallery/synthesis-mindmap.png",
        "/projects/article-research/gallery/report-deliverable.png",
      ],
    },
  },
];