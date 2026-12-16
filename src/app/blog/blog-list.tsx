"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, Tag, ArrowRight, Code, Brain, Server } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type BlogPost } from "@/lib/blog";
import Image from "next/image";

interface BlogListProps {
  posts: BlogPost[];
}

export function BlogList({ posts }: BlogListProps) {
  if (posts.length === 0) {
    return (
      <div className="py-20 text-center">
        <Code className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Статьи скоро появятся</h2>
        <p className="text-muted-foreground">Пока пишу первый пост. Подпишитесь на <a href="/feed.xml" className="underline hover:text-primary">RSS</a>, чтобы не пропустить.</p>
      </div>
    );
  }

  return (
    <div className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Блог</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Разбираю архитектуру, делюсь приёмами, пишу про Next.js, Python, AI и качество кода.
            Без воды — только то, что применяю в продакшене.
          </p>
        </motion.div>

        <div className="space-y-6">
          {posts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <Card className="hover:shadow-lg transition-shadow flex flex-row md:flex-col overflow-hidden">
                  {post.cover && (
                    <div className="relative w-full md:w-auto md:h-64 md:min-w-[320px] bg-muted/50 overflow-hidden">
                      <Image
                        src={post.cover}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 320px"
                      />
                    </div>
                  )}
                  <CardHeader className="flex-1 flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs gap-1">
                          <span className="flex items-center gap-1"><Tag className="h-3 w-3" /> {tag}</span>
                        </Badge>
                      ))}
                      {post.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">+{post.tags.length - 3}</Badge>
                      )}
                    </div>
                    <CardTitle className="text-2xl line-clamp-2">{post.title}</CardTitle>
                    <p className="mt-2 text-muted-foreground line-clamp-3">{post.description}</p>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between pt-0">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(post.date).toLocaleDateString("ru-RU", { year: "numeric", month: "long", day: "numeric" })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {post.readingTime}
                      </span>
                    </div>
                    <span className="flex items-center gap-1 text-primary font-medium">
                      Читать <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-4">Хотите получать новые статьи сразу?</p>
          <div className="flex justify-center gap-4">
            <a href="/feed.xml" className="flex items-center gap-2 text-sm text-primary hover:underline">
              <Code className="h-4 w-4" /> RSS Feed
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}