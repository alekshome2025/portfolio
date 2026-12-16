import { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProjects, type Project } from "../page";
import { ProjectDetail } from "./project-detail";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const project = allProjects.find((p) => p.slug === resolvedParams.slug);
  if (!project) return { title: "Проект не найден" };
  return {
    title: project.title,
    description: project.shortDesc,
    openGraph: {
      title: project.title,
      description: project.shortDesc,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const resolvedParams = await params;
  const project = allProjects.find((p) => p.slug === resolvedParams.slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}