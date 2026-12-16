"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GitBranch, ExternalLink, ArrowLeft, Tag, Clock, CheckCircle, Code, Database, Server, Globe, Layers, Lightbulb, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { allProjects, type Project } from "../data";

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const techCategories = {
    "Frontend": ["Next.js", "React", "TypeScript", "Tailwind", "Vercel AI SDK", "TanStack", "Recharts", "shadcn/ui", "Framer Motion"],
    "Backend": ["FastAPI", "Python", "PostgreSQL", "Prisma", "NextAuth", "WebSockets", "ONVIF"],
    "DevOps": ["Docker", "GitHub Actions", "Vercel", "PWA", "Headless Chrome"],
    "Testing": ["Vitest", "Playwright", "pytest"],
    "Standards": ["ГОСТ", "ТИА-598", "WCAG 2.1", "RBAC"],
  };

  const categorizedTags = project.tags.map((tag) => {
    for (const [category, tags] of Object.entries(techCategories)) {
      if (tags.some((t) => tag.toLowerCase().includes(t.toLowerCase()) || t.toLowerCase().includes(tag.toLowerCase()))) {
        return { tag, category };
      }
    }
    return { tag, category: "Other" };
  });

  const categories = [...new Set(categorizedTags.map((t) => t.category))].filter(Boolean);

  return (
    <article className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button asChild variant="ghost" size="sm" className="gap-1">
            <Link href="/projects">
              <ArrowLeft className="h-4 w-4" /> Назад к проектам
            </Link>
          </Button>
        </motion.div>

        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-2 mb-4">
            {project.featured && <Badge variant="info">Featured</Badge>}
            <Badge variant="secondary">{project.year}</Badge>
            <Badge variant="outline">{project.role}</Badge>
            <Badge variant="outline">{project.team}</Badge>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">{project.title}</h1>
          <p className="text-xl text-muted-foreground mb-8">{project.shortDesc}</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {project.metrics.map((metric) => (
              <Card key={metric.label} className="border-primary/20">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-primary">{metric.value}</div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {project.github && (
              <Button asChild variant="outline" className="gap-2">
                <Link href={project.github} target="_blank" rel="noopener noreferrer">
                  <GitBranch className="h-4 w-4" /> Исходный код
                </Link>
              </Button>
            )}
            {project.demo && (
              <Button asChild className="gap-2">
                <Link href={project.demo} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" /> Живая демо
                </Link>
              </Button>
            )}
          </div>
        </motion.header>

        {/* Tech Stack */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            Технологический стек
          </h2>
          <div className="space-y-6">
            {categories.map((category) => (
              <div key={category}>
                <h3 className="font-medium text-sm text-muted-foreground mb-3 uppercase tracking-wider">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categorizedTags
                    .filter((t) => t.category === category)
                    .map(({ tag }) => (
                      <Badge key={tag} variant="secondary" className="text-sm">{tag}</Badge>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Long Description / Case Study */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 prose prose-lg dark:prose-invert max-w-none"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Code className="h-5 w-5 text-primary" />
            Кейс: от проблемы к решению
          </h2>
          <div className="space-y-6 text-muted-foreground/90 leading-relaxed">
            {project.longDescription
              .split("\n\n")
              .filter(Boolean)
              .map((paragraph, i) => (
                <motion.p key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  {paragraph.startsWith("## ") ? (
                    <strong className="text-foreground text-lg block mb-2">{paragraph.replace("## ", "")}</strong>
                  ) : paragraph.startsWith("- ") ? (
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>{paragraph.replace("- ", "")}</li>
                    </ul>
                  ) : (
                    paragraph
                  )}
                </motion.p>
              ))}
          </div>
        </motion.section>

        {/* Architecture Highlights */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Database className="h-5 w-5 text-primary" />
            Ключевые архитектурные решения
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: Server, title: "Backend", desc: project.slug === "camera-scanner" ? "FastAPI с переиспользованием Python-модулей (camera_client, vendor_profiles, vuln_checker). DPAPI-шифрование паролей." : project.slug === "ai-prompt-lab" ? "Next.js Server Actions + Vercel AI SDK. Поддержка OpenAI, Anthropic, Ollama." : "NextAuth.js v5 (Auth.js) с RBAC. Prisma middleware для audit log. Zod-схемы → TypeScript типы." },
              { icon: Database, title: "Data", desc: project.slug === "camera-scanner" ? "Prisma + PostgreSQL. История сканов, камеры, уязвимости, отчёты. Миграции в CI/CD." : project.slug === "ai-prompt-lab" ? "IndexedDB (idb) для офлайн-истории. Локальные шаблоны DEFIN в JSON." : "PostgreSQL + Prisma. Пользователи, роли, сессии, audit log, настройки." },
              { icon: Globe, title: "Frontend", desc: project.slug === "camera-scanner" ? "React + TanStack Query (кэширование, инвалидация). WebSockets для прогресса сканирования. shadcn/ui." : project.slug === "ai-prompt-lab" ? "useChat hook для стриминга. PWA (workbox). Syntax highlighting (shiki)." : "TanStack Table v8 (сортировка, фильтры, пагинация, группировка, CSV). Recharts. Dark mode." },
              { icon: CheckCircle, title: "Quality", desc: project.slug === "camera-scanner" ? "63 теста (Vitest + Playwright). E2E: скан → отчёт. Lighthouse 95+. TypeScript strict." : project.slug === "ai-prompt-lab" ? "TypeScript strict, 0 any. Unit тесты для утилит. PWA аудит." : "Storybook для UI. Vitest (unit) + Playwright (E2E). ESLint + Prettier + Husky." },
            ].map((item, i) => (
              <Card key={item.title} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* Lessons Learned */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            Уроки и выводы
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Типизация end-to-end (Zod → TypeScript) экономит часы отладки",
              "Server Components + Server Actions = меньше клиентского JS, лучше SEO",
              "TanStack Query / React Query — must have для server state",
              "Playwright E2E тесты ловят баги, которые unit-тесты пропускают",
              "shadcn/ui + Tailwind v4 — скорость разработки UI ×3",
              "CI/CD с preview deployments (Vercel) — стандарт для команд",
            ].map((lesson, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg"
              >
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">{lesson}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center pt-8 border-t"
        >
          <p className="text-muted-foreground mb-4">Заинтересовало? Есть вопросы по архитектуре или стеку?</p>
          <div className="flex justify-center gap-4">
            <Button asChild variant="outline" className="gap-2">
              <Link href="/contact">Обсудить проект <Mail className="h-4 w-4" /></Link>
            </Button>
            {project.github && (
              <Button asChild variant="ghost" className="gap-2">
                <Link href={project.github} target="_blank" rel="noopener noreferrer">
                  <GitBranch className="h-4 w-4" /> Code Review
                </Link>
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </article>
  );
}