"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Code, GitBranch, ExternalLink, ArrowRight, Tag, Clock, CheckCircle, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { allProjects, type Project } from "./data";
import Image from "next/image";

interface ProjectsListProps {
  projects: Project[];
}

export function ProjectsList({ projects }: ProjectsListProps) {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Проекты</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Полноценные production-ready приложения с живыми демо, открытым кодом и документацией.
            Каждый проект — решение реальной проблемы с метриками качества.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow flex flex-col overflow-hidden">
                {/* Thumbnail */}
                <div className="relative h-40 w-full bg-muted/50 overflow-hidden">
                  {project.images?.thumb ? (
                    <Image
                      src={project.images.thumb}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <ImageIcon className="h-12 w-12 opacity-50" />
                    </div>
                  )}
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      {project.featured && (
                        <Badge variant="info" className="mb-2 text-xs">Featured</Badge>
                      )}
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                    </div>
                    <span className="text-muted-foreground text-sm font-mono">{project.year}</span>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col flex-1">
                  <p className="text-muted-foreground text-sm mb-4 flex-1">{project.shortDesc}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 5).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                    {project.tags.length > 5 && (
                      <Badge variant="outline" className="text-xs">+{project.tags.length - 5}</Badge>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-6 text-center">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="p-3 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-primary">{metric.value}</div>
                        <div className="text-xs text-muted-foreground">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-auto">
                    <Button asChild variant="outline" className="flex-1 gap-1">
                      <Link href={`/projects/${project.slug}`}>
                        <ArrowRight className="h-4 w-4" /> Подробнее
                      </Link>
                    </Button>
                    {project.github && (
                      <Button asChild variant="ghost" size="sm" className="gap-1">
                        <Link href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                          <GitBranch className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                    {project.demo && (
                      <Button asChild variant="ghost" size="sm" className="gap-1">
                        <Link href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="Demo">
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-4">Хотите обсудить проект или предложить сотрудничество?</p>
          <Button asChild size="lg" className="gap-2">
            <Link href="/contact">Связаться <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}