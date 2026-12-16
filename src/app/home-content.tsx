"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Code, Briefcase, Zap, Brain, ArrowRight, GitBranch, ExternalLink, Shield, Server, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const featuredProjects = [
  {
    title: "Camera Scanner Dashboard",
    description: "Full-stack IoT дашборд для сканирования сети камер, обнаружения уязвимостей и генерации отчётов. Порт Python → FastAPI + Next.js.",
    tags: ["Next.js", "FastAPI", "Python", "ONVIF", "PostgreSQL"],
    href: "/projects/camera-scanner",
    github: "https://github.com",
    demo: "https://demo.example.com",
    featured: true,
  },
  {
    title: "AI Prompt Lab",
    description: "Инструмент для работы с LLM: шаблоны промптов, стриминг ответов, история, экспорт. Построен на Vercel AI SDK.",
    tags: ["Next.js", "Vercel AI SDK", "OpenAI", "TypeScript"],
    href: "/projects/ai-prompt-lab",
    github: "https://github.com",
    demo: "https://demo.example.com",
    featured: false,
  },
  {
    title: "Admin Dashboard Starter",
    description: "Enterprise-ready админка: RBAC, таблицы с фильтрами, графики, аудит-лог, тёмная тема. На shadcn/ui + TanStack Table.",
    tags: ["Next.js", "NextAuth", "Prisma", "TanStack Table", "Recharts"],
    href: "/projects/admin-dashboard",
    github: "https://github.com",
    demo: "https://demo.example.com",
    featured: false,
  },
];

const skills = [
  { name: "Next.js 15", category: "Frontend", level: 95 },
  { name: "React 19", category: "Frontend", level: 95 },
  { name: "TypeScript", category: "Frontend", level: 95 },
  { name: "Tailwind CSS", category: "Frontend", level: 95 },
  { name: "Python", category: "Backend", level: 95 },
  { name: "FastAPI", category: "Backend", level: 90 },
  { name: "PostgreSQL", category: "Backend", level: 85 },
  { name: "Prisma ORM", category: "Backend", level: 90 },
  { name: "Docker", category: "DevOps", level: 80 },
  { name: "GitHub Actions", category: "DevOps", level: 85 },
  { name: "Vercel AI SDK", category: "AI", level: 85 },
  { name: "Testing (Vitest)", category: "Quality", level: 80 },
];

export function HomeContent() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6 flex flex-wrap gap-2"
              >
                <Badge variant="info" className="text-xs">Next.js 15 + TypeScript</Badge>
                <Badge variant="success" className="text-xs">Python + FastAPI</Badge>
                <Badge variant="default" className="text-xs">AI Integration</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance"
              >
                Строю надежные <span className="text-primary">B2B веб-приложения</span> на Next.js и Python
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl"
              >
                Специализируюсь на IoT-дашбордах, AI-интеграциях и enterprise-ready решениях.
                Чистый код, тесты, CI/CD — не опции, а стандарт.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Button asChild size="xl" className="gap-2">
                  <Link href="/projects">Смотреть проекты <ArrowRight className="h-5 w-5" /></Link>
                </Button>
                <Button asChild variant="outline" size="xl" className="gap-2">
                  <Link href="/contact">Связаться <Mail className="h-5 w-5" /></Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground"
              >
                <div className="flex items-center gap-2">
                  <GitBranch className="h-4 w-4" />
                  <span>Open Source</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  <span>Performance First</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span>Type Safety</span>
                </div>
              </motion.div>
            </div>

            {/* Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 rounded-2xl blur-2xl" />
                <div className="relative rounded-2xl border bg-card p-6 shadow-xl">
                  <div className="space-y-4 font-mono text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <span className="text-xs">// portfolio.ts</span>
                    </div>
                    <div className="space-y-2 pl-4 border-l-2 border-primary/20">
                      <div className="flex items-center gap-2">
                        <span className="text-green-500">const</span>
                        <span className="text-yellow-500">stack</span>
                        <span className="text-muted-foreground">=</span>
                        <span className="text-pink-500">[</span>
                        <span className="text-cyan-400">"Next.js"</span>
                        <span className="text-muted-foreground">,</span>
                        <span className="text-cyan-400">"Python"</span>
                        <span className="text-muted-foreground">,</span>
                        <span className="text-cyan-400">"TypeScript"</span>
                        <span className="text-pink-500">]</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-green-500">const</span>
                        <span className="text-yellow-500">focus</span>
                        <span className="text-muted-foreground">=</span>
                        <span className="text-pink-500">[</span>
                        <span className="text-cyan-400">"IoT"</span>
                        <span className="text-muted-foreground">,</span>
                        <span className="text-cyan-400">"AI"</span>
                        <span className="text-muted-foreground">,</span>
                        <span className="text-cyan-400">"B2B"</span>
                        <span className="text-pink-500">]</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-green-500">const</span>
                        <span className="text-yellow-500">quality</span>
                        <span className="text-muted-foreground">=</span>
                        <span className="text-pink-500">&#123;</span>
                        <span className="text-cyan-400">tests</span>
                        <span className="text-muted-foreground">:</span> <span className="text-orange-400">100%</span>
                        <span className="text-muted-foreground">,</span>
                        <span className="text-cyan-400">coverage</span>
                        <span className="text-muted-foreground">:</span> <span className="text-orange-400">95%</span>
                        <span className="text-cyan-400">typescript</span>
                        <span className="text-muted-foreground">:</span> <span className="text-orange-400">strict</span>
                        <span className="text-pink-500">&#125;</span>
                      </div>
                    </div>
                    <div className="pt-4 border-t flex items-center gap-4 text-xs text-muted-foreground">
                      <span>63 теста проходят</span>
                      <span>•</span>
                      <span>Lighthouse 95+</span>
                      <span>•</span>
                      <span>WCAG 2.1 AA</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Избранные проекты</h2>
              <p className="mt-2 text-muted-foreground">Полноценные production-ready приложения с живыми демо</p>
            </div>
            <Button asChild variant="ghost" className="gap-2">
              <Link href="/projects">Все проекты <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-xl">{project.title}</CardTitle>
                        {project.featured && (
                          <Badge variant="info" className="mt-2 text-xs">Featured</Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-1">
                    <p className="text-muted-foreground text-sm mb-4 flex-1">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                      {project.tags.length > 4 && (
                        <Badge variant="outline" className="text-xs">+{project.tags.length - 4}</Badge>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button asChild variant="outline" size="sm" className="flex-1 gap-1">
                        <Link href={project.github} target="_blank" rel="noopener noreferrer">
                          <GitBranch className="h-4 w-4" /> Code
                        </Link>
                      </Button>
                      <Button asChild variant="outline" size="sm" className="flex-1 gap-1">
                        <Link href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" /> Demo
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Технический стек</h2>
            <p className="mt-2 text-muted-foreground">Инструменты, которые я использую ежедневно</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {["Frontend", "Backend", "DevOps & AI"].map((category) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  {category === "Frontend" && <Code className="h-5 w-5 text-primary" />}
                  {category === "Backend" && <Server className="h-5 w-5 text-primary" />}
                  {category === "DevOps & AI" && <Brain className="h-5 w-5 text-primary" />}
                  {category}
                </h3>
                <div className="space-y-3">
                  {skills
                    .filter((s) => s.category === category)
                    .map((skill) => (
                      <div key={skill.name} className="group">
                        <div className="flex justify-between text-sm mb-1">
                          <span>{skill.name}</span>
                          <span className="text-muted-foreground font-mono">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="h-full bg-primary rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Готов обсудить ваш проект?
          </h2>
          <p className="text-primary-foreground/80 mb-8 text-lg">
            Ищу интересные вызовы: от IoT-дашбордов до AI-продуктов. Пишите — обсудим.
          </p>
          <Button asChild size="xl" variant="secondary" className="gap-2">
            <Link href="/contact">Написать мне <Mail className="h-5 w-5" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}