"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, GitBranch, Link, Send, MapPin, Clock, Loader2, CheckCircle, AlertCircle, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const socialLinks = [
  { name: "Email", href: "mailto:alekshome2022@gmail.com", icon: Mail, description: "Основной способ связи", color: "text-blue-500" },
  { name: "Telegram", href: "https://t.me/yourusername", icon: Send, description: "Быстрые вопросы", color: "text-blue-500" },
  { name: "GitHub", href: "https://github.com/alekshome2025", icon: GitBranch, description: "Код и проекты", color: "text-foreground" },
  { name: "LinkedIn", href: "https://linkedin.com/in/yourusername", icon: Link, description: "Профессиональный профиль", color: "text-blue-600" },
];

const availability = [
  { icon: Coffee, title: "Свободен для проектов", desc: "Могу начать через 1-2 недели" },
  { icon: Clock, title: "Часовой пояс", desc: "UTC+3 (МСК), гибкое расписание" },
  { icon: Send, title: "Время ответа", desc: "Обычно отвечаю в течение 4-6 часов" },
];

const faq = [
  {
    q: "Какие проекты вы берёте?",
    a: "Full-stack веб-приложения (Next.js, Python/FastAPI), AI-интеграции, IoT-дашборды, админ-панели, автоматизация. Рассмотрю интересные задачи любого масштаба.",
  },
  {
    q: "Какой формат работы предпочитаете?",
    a: "Удалёнка (full-time / part-time / проектная). Готов к командировкам при необходимости. Контракт: B2B (ИП/Самозанятость) или штат.",
  },
  {
    q: "Каков типичный процесс?",
    a: "1) Звонок/встреча — разбор задачи и ожиданий. 2) Тех. спецификация + оценка. 3) Договор / оффер. 4) Итеративная разработка с демо раз в 1-2 недели. 5) Приёмка, доки, передача.",
  },
  {
    q: "Работаете с легаси / чужым кодом?",
    a: "Да. Аудит кодовой базы, рефакторинг, покрытие тестами, миграция на современный стек — часть моей практики.",
  },
  {
    q: "Есть ли опыт работы в команде?",
    a: "Да. Code review, CI/CD, Git flow, конвенции коммитов, ADR, менторинг джуниоров. Комфортно в команде 3-10 человек.",
  },
];

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Ошибка отправки");
      }

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Неизвестная ошибка");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <Badge variant="info" className="mb-4 text-sm">Open for work</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">Давайте поработаем вместе</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Открыт для полноценных проектов, консультаций и нетворкинга. Напишите — обсудим вашу задачу.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Напишите мне</CardTitle>
                <p className="text-muted-foreground text-sm">Заполните форму — отвечу в течение рабочего дня</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Имя *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Иван Иванов"
                        disabled={status === "loading"}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="ivan@example.com"
                        disabled={status === "loading"}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="subject">Тема *</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      placeholder="Например: Разработка IoT-дашборда"
                      disabled={status === "loading"}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message">Сообщение *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Опишите задачу, сроки, бюджет, стек..."
                      disabled={status === "loading"}
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
                      <AlertCircle className="h-4 w-4 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {status === "success" && (
                    <div className="flex items-center gap-2 p-3 bg-green-500/10 text-green-500 rounded-lg text-sm">
                      <CheckCircle className="h-4 w-4 flex-shrink-0" />
                      <span>Сообщение отправлено! Отвечу в ближайшее время.</span>
                    </div>
                  )}

                  <Button type="submit" className="w-full" disabled={status === "loading"} size="lg">
                    {status === "loading" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Отправка...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Отправить
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GitBranch className="h-5 w-5 text-primary" />
                  Соцсети и код
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
                    >
                      <div className={cn("p-2 rounded-lg transition-colors", social.color + "/10")}>
                        <social.icon className={cn("h-5 w-5", social.color)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{social.name}</div>
                        <div className="text-sm text-muted-foreground truncate">{social.description}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Доступность
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {availability.map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary flex-shrink-0">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm text-muted-foreground">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6 border-primary/20 bg-primary/5">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="font-medium mb-2">Предпочитаете мессенджеры?</p>
                  <p className="text-sm text-muted-foreground mb-4">Telegram — самый быстрый способ связаться</p>
                  <Button asChild variant="default" className="gap-2 w-full sm:w-auto">
                    <a href="https://t.me/yourusername" target="_blank" rel="noopener noreferrer">
                      <Send className="h-4 w-4" />
                      Написать в Telegram
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold mb-8 text-center flex items-center justify-center gap-2">
            <Coffee className="h-5 w-5 text-primary" />
            Частые вопросы
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {faq.map((item, i) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="p-5 bg-muted/30 rounded-xl"
              >
                <h4 className="font-semibold mb-2">{item.q}</h4>
                <p className="text-sm text-muted-foreground">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}