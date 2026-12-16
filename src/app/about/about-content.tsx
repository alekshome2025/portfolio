"use client";

import { motion } from "framer-motion";
import { Code, Server, Brain, Award, BookOpen, Heart, Coffee, Terminal, GitBranch, Link, Send, Mail, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const techRadar = [
  { ring: "Adopt", items: ["Next.js 15", "TypeScript", "Tailwind v4", "PostgreSQL", "Prisma", "Vitest", "Playwright", "GitHub Actions", "Vercel"] },
  { ring: "Trial", items: ["Vercel AI SDK", "TanStack Query", "shadcn/ui", "NextAuth v5", "Recharts", "PWA (Workbox)", "Ollama"] },
  { ring: "Assess", items: ["React Server Components", "Server Actions", "tRPC", "Drizzle ORM", "Turso", "Electric SQL", "React 19"] },
  { ring: "Hold", items: ["Class Components", "Redux Toolkit", "Create React App", "CSS Modules", "Webpack", "Babel"] },
];

const timeline = [
  { year: "2025", title: "Full Stack / AI Integration", desc: "Next.js 15, Vercel AI SDK, RAG, мульти-модельные чаты, PWA", icon: Brain, color: "text-purple-500" },
  { year: "2024", title: "Python Engineering", desc: "Camera Scanner v3.22, Fiber Optic Generator, Android TV Optimizer, 63 pytest теста", icon: Code, color: "text-blue-500" },
  { year: "2023", title: "DevOps & Automation", desc: "ADB, Bash, CI/CD, Docker, GitHub Actions, инфраструктура для IoT", icon: Server, color: "text-green-500" },
  { year: "2022", title: "Enterprise Patterns", desc: "RBAC, Audit Log, микросервисы, PostgreSQL, миграции, код-ревью", icon: Award, color: "text-amber-500" },
  { year: "2021", title: "Learning & Growth", desc: "Python, SQL, тестирование, clean architecture, open source контрибьюты", icon: BookOpen, color: "text-cyan-500" },
];

const principles = [
  { icon: Code, title: "Type Safety First", desc: "TypeScript strict, Zod схемы end-to-end, 0 any в продакшене. Типы = документация." },
  { icon: Server, title: "Server-First Rendering", desc: "RSC + Server Actions по умолчанию. Клиентский JS — только для интерактивности." },
  { icon: Brain, title: "AI as Tool, Not Magic", desc: "Промпт-инжиниринг (DEFIN), eval-пipeline, observability. LLM — часть стека, не black box." },
  { icon: Award, title: "Test Pyramid in Practice", desc: "Unit (Vitest) → Integration → E2E (Playwright). CI gates на coverage и Lighthouse." },
  { icon: BookOpen, title: "Documentation as Code", desc: "README, ADR, API docs (OpenAPI), Storybook. Доки обновляются вместе с кодом." },
  { icon: Heart, title: "Developer Experience", desc: "DX = скорость итерации. Hot reload, type-safe APIs, preview deployments, отличные ошибки." },
];

const funFacts = [
  { icon: Coffee, label: "Кофе в день", value: "3-4 чашки" },
  { icon: Heart, label: "Люблю", value: "Чистый код и хорошие доки" },
  { icon: Terminal, label: "Shell", value: "zsh + starship" },
  { icon: GitBranch, label: "Open Source", value: "Контрибьютор" },
];

export function AboutContent() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <Badge variant="info" className="mb-4 text-sm">Senior Full Stack Developer</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">Создаю надежные веб-приложения и AI-инструменты</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            5+ лет в разработке. Сильный Python-бэкграунд (IoT, автотесты, генерация отчётов), последние 2 года —
            полноценный TypeScript/Next.js full-stack. Прошёл курс DEFIN AI (промпт-инжиниринг, визуальный дизайн, видео).
            Открыт для полноценных проектов, консультаций и командной работы.
          </p>
        </motion.section>

        {/* Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Путь разработчика
          </h2>
          <div className="relative pl-6 border-l border-primary/20">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative mb-8 last:mb-0"
              >
                <div className="absolute left-[-34px] top-1 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                  <item.icon className={`h-5 w-5 ${item.color}`} />
                </div>
                <div className="bg-muted/30 p-5 rounded-xl">
                  <div className="font-mono text-primary text-sm mb-1">{item.year}</div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Principles */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <Code className="h-5 w-5 text-primary" />
            Принципы работы
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {principles.map((principle, i) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="p-5 bg-muted/30 rounded-xl hover:shadow-md transition-shadow"
              >
                <div className="p-2 bg-primary/10 rounded-lg text-primary mb-3 inline-flex">
                  <principle.icon className="h-5 w-5" />
                </div>
                <h4 className="font-semibold mb-2">{principle.title}</h4>
                <p className="text-sm text-muted-foreground">{principle.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Tech Radar */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            Tech Radar
          </h2>
          <div className="space-y-6">
            {techRadar.map((ring, i) => (
              <motion.div
                key={ring.ring}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-5 bg-muted/30 rounded-xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant={ring.ring === "Adopt" ? "default" : ring.ring === "Trial" ? "secondary" : ring.ring === "Assess" ? "outline" : "outline"} className="text-sm">
                    {ring.ring}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {ring.ring === "Adopt" && "Использую в продакшене, рекомендую"}
                    {ring.ring === "Trial" && "Пробую на пет-проектах, оцениваю для продакшена"}
                    {ring.ring === "Assess" && "Изучаю, слежу за madureness"}
                    {ring.ring === "Hold" && "Не использую в новых проектах"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {ring.items.map((item) => (
                    <Badge key={item} variant="secondary" className="text-xs">{item}</Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Fun Facts */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            Пара фактов
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {funFacts.map((fact, i) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-5 bg-muted/30 rounded-xl"
              >
                <div className="p-2 bg-primary/10 rounded-lg text-primary mb-3 inline-flex">
                  <fact.icon className="h-5 w-5" />
                </div>
                <div className="font-medium text-sm text-muted-foreground">{fact.label}</div>
                <div className="font-semibold mt-1">{fact.value}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center pt-8 border-t"
        >
          <p className="text-muted-foreground mb-4">Есть проект или просто хочется пообщаться?</p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg" className="gap-2">
              <a href="/contact">Написать мне <Mail className="h-5 w-5" /></a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <GitBranch className="h-5 w-5" /> GitHub
              </a>
            </Button>
          </div>
        </motion.section>
      </div>
    </div>
  );
}