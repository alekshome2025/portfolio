import { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Folder, FileText, BarChart3, Calendar, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Артефакты проектов",
  description: "Галерея скриншотов, диаграмм, презентаций и прочих артефактов из моих проектов. Показать процесс создания продукта.",
};

interface ArtifactCategory {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
}

const categories: ArtifactCategory[] = [
  { id: "screenshots", name: "Скриншоты", icon: BarChart3, description: "Интерфейсы, диаграммы, визуализации" },
  { id: "documents", name: "Документы", icon: FileText, description: "Технические задания, спецификации" },
  { id: "presentations", name: "Презентации", icon: Calendar, description: "Pitch деки, обучающие материалы" },
  { id: "code", name: "Код/Артефакты", icon: GitBranch, description: "Графики кода, архитектурные схемы" },
];

interface ArtifactsByProject {
  project: string;
  slug: string;
  screenshots: string[];
  documents: string[];
  presentations: string[];
  source: string;
  category: string;
}

const projectArtifacts: ArtifactsByProject[] = [
  {
    project: "Camera Scanner Dashboard",
    slug: "camera-scanner",
    screenshots: [
      "01-cameras-light",
      "02-cameras-dark",
      "03-scanner-light",
      "04-scanner-dark",
      "05-reports-light",
      "06-reports-dark",
      "07-audit-light",
      "08-audit-dark",
      "09-database-light",
      "10-database-dark",
      "11-journal-light",
      "12-journal-dark",
      "13-license-light",
      "14-license-dark",
      "15-credentials",
      "16-settings-light",
      "17-settings-dark",
      "18-help-light",
      "19-help-dark",
      "20-pro-light",
      "21-pro-dark",
      "22-workspace",
      "23-ribbon",
      "24-shell",
      "25-menus",
      "26-gen-transfer",
      "27-gen-issue",
    ],
    documents: [],
    presentations: [],
    source: "/projects/camera-scanner",
    category: "screenshots",
  },
  {
    project: "Fiber Optic Generator",
    slug: "fiber-optic-generator",
    screenshots: [
      "01-start",
      "02-square-round",
      "03-square-sharp",
      "04-columns-dialog",
      "05-table",
      "06-import-formulas",
      "07-after-import",
      "08-import-warning",
      "09-after-append",
      "10-mobile",
      "11-start-v2",
      "12-twosided",
      "13-twosided-upright",
      "14-columns",
      "15-append",
      "62-inputs-final",
    ],
    documents: [
      "print",
      "print-final",
    ],
    presentations: [],
    source: "/projects/fiber-optic-generator",
    category: "screenshots",
  },
  {
    project: "BolidKDL Inspector",
    slug: "bolidkdl-inspector",
    screenshots: [
      "шаг1-подключение",
      "шаг2-сканирование",
      "шаг3-опрос",
      "шаг4-параметры",
      "шаг5-отчёт",
    ],
    documents: [],
    presentations: [],
    source: "/projects/fiber-optic-generator",
    category: "screenshots",
  },
  {
    project: "AI Image Generation & Restoration",
    slug: "ai-image-generation",
    screenshots: [
      "before-after-restoration",
      "identity-lock-demo",
      "style-transfer",
      "defin-prompt-example",
      "upscale-8k",
      "character-consistency",
    ],
    documents: [],
    presentations: [],
    source: "/projects/ai-image-generation",
    category: "screenshots",
  },
  {
    project: "Poster & Calendar Design",
    slug: "poster-calendar-design",
    screenshots: [
      "calendar-2025-wall",
      "calendar-desk",
      "poster-techconf",
      "poster-ai-history",
      "pdf-print-ready",
      "grid-generator-code",
    ],
    documents: [
      "print",
      "print-final",
    ],
    presentations: [],
    source: "/projects/poster-calendar-design",
    category: "documents",
  },
  {
    project: "Presentation Design",
    slug: "presentation-design",
    screenshots: [
      "pitch-deck-saas",
      "course-prompt-eng",
      "annual-report-cto",
      "infographic-slide",
      "animation-timing",
      "template-library",
    ],
    documents: [],
    presentations: [],
    source: "/projects/presentation-design",
    category: "presentations",
  },
  {
    project: "Marketplace Product Cards",
    slug: "marketplace-cards",
    screenshots: [
      "wb-main-photo",
      "ozon-infographic",
      "yamarket-lifestyle",
      "amazon-a-plus",
      "etsy-process",
      "comparison-chart",
    ],
    documents: [],
    presentations: [],
    source: "/projects/marketplace-cards",
    category: "screenshots",
  },
  {
    project: "Article Research & Analysis",
    slug: "article-research-analysis",
    screenshots: [
      "competitive-matrix",
      "user-pain-analysis",
      "tech-trend-landscape",
      "source-verification",
      "synthesis-mindmap",
      "report-deliverable",
    ],
    documents: [],
    presentations: [],
    source: "/projects/article-research",
    category: "code",
  },
];

export default function ArtifactsPage() {
  return (
    <div className="container mx-auto py-12 max-w-6xl">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Артефакты проектов</h1>
        <p className="text-muted-foreground max-w-3xl">
          Эта галерея демонстрирует процесс создания продуктов: скриншоты интерфейсов, 
          архитектурные схемы, документация, презентации. Каждый артефакт — это кусок истории
          разработки, который можно использовать как справочный материал или inspiration.
        </p>
      </header>

      <div className="space-y-12">
        {projectArtifacts.map((project) => (
          <section key={project.slug}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">
                {project.project}
                <Link href={`/projects/${project.slug}`} className="ml-3 text-sm text-muted-foreground">
                  → См. детали
                </Link>
              </h2>
              <Button asChild variant="ghost" size="sm">
                <Link href={project.source}>
                  <GitBranch className="h-4 w-4 mr-2" />
                  GitHub
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {project.screenshots.map((artifact, idx) => (
                <Card key={idx} className="overflow-hidden">
                  <CardHeader className="p-4 pb-0">
                    <CardTitle className="text-sm mb-2">
                      {artifact.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4">
                    <img
                      src={`${project.source}/gallery/${artifact}.png`}
                      alt={artifact}
                      className="w-full h-32 md:h-40 object-cover rounded-md shadow-sm"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-16 py-12 border-t">
        <h2 className="text-2xl font-bold mb-6">Все артефакты</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projectArtifacts.map((project) => (
            <Card key={project.slug}>
              <CardHeader>
                <CardTitle className="text-lg">
                  <Link href={`/projects/${project.slug}`}>{project.project}</Link>
                </CardTitle>
                <CardDescription>
                  {project.screenshots.length} скриншотов
                  {project.documents.length > 0 && `, ${project.documents.length} документов`}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.screenshots.slice(0, 3).map((s, i) => (
                    <Badge key={i} variant="outline" className="text-xs">
                      {s}
                    </Badge>
                  ))}
                  {project.screenshots.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.screenshots.length - 3} ещё
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}