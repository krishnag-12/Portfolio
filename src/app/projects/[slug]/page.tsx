import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/constants";
import { ProjectDetail } from "./project-detail";

/**
 * Generate static params for all project slugs.
 */
export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

/**
 * Generate metadata for each project page.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found | Krishna Gupta" };
  }

  return {
    title: `${project.title} | Krishna Gupta`,
    description: project.description,
  };
}

/**
 * Project detail page — deep-dive into a specific project.
 */
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}
