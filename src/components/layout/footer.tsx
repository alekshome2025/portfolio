import Link from "next/link";
import { GitBranch, Link as LinkedinIcon, Send, Mail, Code, Heart, Rss } from "lucide-react";
import { cn } from "@/lib/utils";

const socialLinks = [
  { name: "GitHub", href: "https://github.com/alekshome2025", icon: GitBranch, ariaLabel: "GitHub" },
  { name: "LinkedIn", href: "https://linkedin.com", icon: LinkedinIcon, ariaLabel: "LinkedIn" },
  { name: "Telegram", href: "https://t.me", icon: Send, ariaLabel: "Telegram" },
  { name: "Email", href: "mailto:alekshome2022@gmail.com", icon: Mail, ariaLabel: "Email" },
  { name: "RSS", href: "/feed.xml", icon: Rss, ariaLabel: "RSS Feed" },
];

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2" aria-label="Go to homepage">
              <Code className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl tracking-tight">Portfolio</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Строю надежные B2B веб-приложения на Next.js и Python.
              Специализируюсь на IoT-дашбордах и AI-интеграциях.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="font-semibold">Навигация</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/projects" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Проекты</Link></li>
              <li><Link href="/artifacts" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Артефакты</Link></li>
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Обо мне</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Контакты</Link></li>
              <li><Link href="/feed.xml" className="text-sm text-muted-foreground hover:text-foreground transition-colors">RSS Feed</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold">Связаться</h3>
            <div className="mt-4 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className={cn(
                    "text-muted-foreground hover:text-primary transition-colors",
                    "h-5 w-5"
                  )}
                >
                  <social.icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1">
            Сделано с <Heart className="h-4 w-4 text-red-500" aria-hidden="true" /> на Next.js 15, TypeScript и Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}