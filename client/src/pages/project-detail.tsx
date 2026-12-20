import { useEffect } from "react";
import { Link, useRoute } from "wouter";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ProjectImage, ProjectLinks, StatusBadge, TagList } from "@/components/ProjectParts";
import NotFound from "@/pages/not-found";
import { getProject } from "@/lib/projects";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-3 text-xl font-bold text-gray-900">{title}</h2>
      {children}
    </section>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-2 pl-5 text-gray-700">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:slug");
  const project = params ? getProject(params.slug) : undefined;
  const study = project?.caseStudy;

  useEffect(() => {
    if (project) document.title = `${project.title} | Andile Mhlanga`;
  }, [project]);

  if (!project || !study) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="px-6 pb-16 pt-28">
        <div className="mx-auto max-w-3xl">
          <Link href="/projects" className="mb-8 inline-flex items-center gap-2 text-sm text-gray-700 hover:text-black">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> All projects
          </Link>

          <p className="mb-3 text-sm text-gray-600">{project.category}</p>
          <div className="mb-4 flex flex-wrap items-center gap-4">
            <h1 className="text-4xl font-bold text-gray-900">{project.title}</h1>
            <StatusBadge status={project.status} />
          </div>
          <p className="mb-6 text-lg text-gray-700">{project.summary}</p>
          <div className="mb-8"><ProjectLinks project={project} /></div>
          <div className="mb-12 overflow-hidden rounded-xl border border-gray-200">
            <ProjectImage src={project.image} title={project.title} noUi={project.noUi} label={project.imageLabel} />
          </div>

          <Block title="The problem"><p className="text-gray-700">{study.problem}</p></Block>
          <Block title="The solution"><p className="text-gray-700">{study.solution}</p></Block>
          {study.contribution && (
            <Block title="My contribution"><p className="text-gray-700">{study.contribution}</p></Block>
          )}
          {study.features && <Block title="What it does"><List items={study.features} /></Block>}
          <Block title="Technology used"><TagList tags={project.tags} /></Block>
          <Block title="Key engineering decisions"><List items={study.decisions} /></Block>
          {study.implemented && (
            <Block title="Implemented so far"><List items={study.implemented} /></Block>
          )}
          {study.planned && <Block title="Planned, not yet built"><List items={study.planned} /></Block>}
          {study.challenges && (
            <Block title="Challenges and lessons learned"><List items={study.challenges} /></Block>
          )}
          <Block title="Project status"><p className="text-gray-700">{project.statusNote}</p></Block>
        </div>
      </main>
      <Footer />
    </div>
  );
}
