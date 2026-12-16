import { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/blog";
import { BlogList } from "./blog-list";

export const metadata: Metadata = {
  title: "Блог",
  description: "Статьи про Next.js, Python, FastAPI, AI интеграции, архитектуру и качество кода.",
};

export default function BlogPage() {
  const posts = getAllBlogPosts();
  return <BlogList posts={posts} />;
}