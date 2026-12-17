import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Имя слишком короткое"),
  email: z.string().email("Неверный email"),
  subject: z.string().min(1, "Выберите тему"),
  message: z.string().min(20, "Сообщение слишком короткое (минимум 20 символов)"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = contactSchema.parse(body);

    // В продакшене здесь отправка email через Resend, Nodemailer, EmailJS и т.д.
    // Пример с Resend:
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'Portfolio <onboarding@resend.dev>',
    //   to: ['alekshome2022@gmail.com'],
    //   subject: `[Portfolio] ${validated.subject}: ${validated.name}`,
    //   html: `<p><strong>Имя:</strong> ${validated.name}</p><p><strong>Email:</strong> ${validated.email}</p><p><strong>Тема:</strong> ${validated.subject}</p><p><strong>Сообщение:</strong></p><p>${validated.message.replace(/\n/g, '<br>')}</p>`,
    // });

    console.log("Contact form submission:", validated);

    // Имитация задержки сети
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      { success: true, message: "Сообщение отправлено! Отвечу в течение 2-4 часов." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, message: "Ошибка сервера. Попробуйте позже или напишите в Telegram." },
      { status: 500 }
    );
  }
}