import { Metadata } from "next";
import { AboutContent } from "./about-content";

export const metadata: Metadata = {
  title: "Обо мне",
  description: "Full Stack Developer: Next.js, Python, AI интеграции, IoT дашборды. Опыт, стек, принципы работы.",
};

export default function AboutPage() {
  return <AboutContent />;
}