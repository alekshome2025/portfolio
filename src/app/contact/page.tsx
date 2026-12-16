import { Metadata } from "next";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Связаться со мной: email, Telegram, GitHub, LinkedIn. Открыт для проектов, консультаций и нетворкинга.",
};

export default function ContactPage() {
  return <ContactForm />;
}