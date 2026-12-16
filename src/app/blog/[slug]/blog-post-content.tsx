"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Tag, ArrowLeft, Share2, Code, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MDXRemote } from "next-mdx-remote/rsc";
import { type BlogPost } from "@/lib/blog";
import Image from "next/image";

interface BlogPostContentProps {
  post: BlogPost;
}

const components = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="text-4xl font-bold tracking-tight mb-6 mt-10 first:mt-0" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl font-bold tracking-tight mb-4 mt-10 pb-2 border-b first:mt-0" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl font-bold tracking-tight mb-3 mt-8 first:mt-0" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-muted-foreground/90 leading-relaxed mb-6" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc list-inside space-y-2 mb-6 ml-4" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal list-inside space-y-2 mb-6 ml-4" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="text-muted-foreground/90 leading-relaxed" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-primary hover:underline underline-offset-2" {...props} />
  ),
  blockquote: (props: React.QuoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-4 border-primary pl-6 italic text-muted-foreground/90 my-6" {...props} />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono text-primary" {...props} />
  ),
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className="bg-muted/50 rounded-lg p-4 overflow-x-auto mb-6" {...props} />
  ),
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto mb-6">
      <table className="w-full border-collapse" {...props} />
    </div>
  ),
  th: (props: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th className="border border-muted p-3 text-left font-semibold bg-muted/50" {...props} />
  ),
  td: (props: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="border border-muted p-3" {...props} />
  ),
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    if (!props.src || typeof props.src !== "string") return null;
    return (
      <div className="my-6 rounded-lg overflow-hidden">
        <Image
          src={props.src}
          alt={props.alt || ""}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 80vw"
          style={{ width: "100%", height: "auto", aspectRatio: "16/9" }}
        />
      </div>
    );
  },
  hr: () => <hr className="border-muted my-10" />,
};

export function BlogPostContent({ post }: BlogPostContentProps) {
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareTitle = post.title;

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
  };

  return (
    <article className="py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button asChild variant="ghost" size="sm" className="gap-1">
            <a href="/blog">
              <ArrowLeft className="h-4 w-4" /> Назад к блогу
            </a>
          </Button>
        </motion.div>

        {/* Cover Image */}
        {post.cover && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 rounded-xl overflow-hidden aspect-video"
          >
            <Image
              src={post.cover}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 80vw"
            />
          </motion.div>
        )}

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="gap-1">
                <span className="flex items-center gap-1">
                  <Tag className="h-3 w-3" /> {tag}
                </span>
              </Badge>
            ))}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-balance mb-4">{post.title}</h1>
          <p className="text-xl text-muted-foreground mb-6">{post.description}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("ru-RU", { year: "numeric", month: "long", day: "numeric" })}</time>
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readingTime}
            </span>
            <span className="flex items-center gap-1 ml-auto">
              <Share2 className="h-4 w-4" />
              <Button variant="ghost" size="sm" onClick={copyLink} className="gap-1 h-8 px-2">
                <Copy className="h-4 w-4" /> Копировать ссылку
              </Button>
            </span>
          </div>
        </motion.header>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-lg dark:prose-invert max-w-none"
        >
          <MDXRemote source={post.content} components={components} />
        </motion.div>

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 pt-8 border-t"
        >
          <p className="text-muted-foreground mb-4 text-center">Понравилась статья? Есть вопросы или дополнения?</p>
          <div className="flex justify-center gap-4">
            <Button asChild variant="outline" className="gap-2">
              <a href="/contact">Обсудить <Code className="h-4 w-4" /></a>
            </Button>
            <Button asChild variant="ghost" className="gap-2" onClick={copyLink}>
              <span className="flex items-center gap-2">
                <Share2 className="h-4 w-4" /> Поделиться
              </span>
            </Button>
          </div>
        </motion.div>
      </div>
    </article>
  );
}