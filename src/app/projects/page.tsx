import { Metadata } from "next";
import { allProjects, type Project } from "./data";
import { ProjectsList } from "./projects-list";

export const metadata: Metadata = {
  title: "Проекты",
  description: "Полноценные production-ready приложения: IoT-дашборды, AI-инструменты, Enterprise админки.",
};

// Re-export for other modules
export { allProjects, type Project };

export default function ProjectsPage() {
  return <ProjectsList projects={allProjects} />;
}