import { Metadata } from "next";
import { HomeContent } from "./home-content";

export const metadata: Metadata = {
  title: "Portfolio — Full Stack Developer",
  description: "Next.js 15, Python, AI интеграции, IoT дашборды. Production-ready приложения с метриками качества.",
  openGraph: {
    title: "Portfolio — Full Stack Developer",
    description: "Next.js 15, Python, AI интеграции, IoT дашборды. Production-ready приложения с метриками качества.",
    type: "website",
  },
};

export default function HomePage() {
  return <HomeContent />;
}