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
    slug: "bolidkdl-inspector",
    title: "BolidKDL Inspector",
    shortDesc: "Утилита для анализа и проверки KDL-файлов",
    description: "Пошаговая инструкция по использованию BolidKDL Inspector для анализа KDL-файлов, сканирования сети, опроса устройств и генерации отчетов.",
    longDescription: `
      ## Проблема
      Пользователи BolidKDL нуждаются в простой утилите для анализа KDL-файлов и проверки устройств в сети.

      ## Решение
      BolidKDL Inspector - пошаговая утилита, которая помогает пользователям:
      - Подключаться к устройствам через сеть
      - Сканировать сеть на наличие KDL-устройств
      - Опрашивать устройства и получать параметры
      - Генерировать отчеты о состоянии устройств

      ## Результаты
      - Упрощенный процесс анализа KDL-файлов
      - Визуальная пошаговая инструкция
      - Автоматическая генерация отчетов
    `,
    tags: ["Python", "KDL", "Network", "Analysis", "GUI"],
    metrics: [
      { label: "Шагов", value: "5" },
      { label: "Формат", value: "A4" },
      { label: "Время", value: "<5 мин" },
    ],
    github: "https://github.com/alekshome2025/bolidkdl-inspector",
    demo: null,
    featured: false,
    year: 2024,
    role: "Python Developer",
    team: "Solo",
    images: {
      hero: "/projects/fiber-optic-generator/hero.png",
      thumb: "/projects/fiber-optic-generator/thumb.png",
      gallery: [
        "/projects/fiber-optic-generator/gallery/шаг1-подключение.png",
        "/projects/fiber-optic-generator/gallery/шаг2-сканирование.png",
        "/projects/fiber-optic-generator/gallery/шаг3-опрос.png",
        "/projects/fiber-optic-generator/gallery/шаг4-параметры.png",
        "/projects/fiber-optic-generator/gallery/шаг5-отчёт.png",
      ],
    },
  },
];