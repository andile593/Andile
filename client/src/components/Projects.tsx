import { Link } from "wouter";
import { additionalProjects, featuredProjects } from "@/lib/projects";
import {
  CompactCard,
  ProjectImage,
  ProjectLinks,
  StatusBadge,
  TagList,
} from "@/components/ProjectParts";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">Projects</p>
          <h2 className="mb-6 text-4xl font-bold leading-tight text-gray-900">Featured projects</h2>
          <p className="max-w-2xl text-gray-700">
            Three projects that best show how I work: an AI-assisted app with a controlled
            workflow, a live e-commerce platform, and a backend API focused on data isolation.
          </p>
        </div>

        <div className="mb-20 space-y-12">
          {featuredProjects.map((project, index) => (
            <article
              key={project.slug}
              className="project-card grid overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg md:grid-cols-2"
            >
              <div className={index % 2 === 1 ? "md:order-last" : ""}>
                <ProjectImage src={project.image} title={project.title} noUi={project.noUi} label={project.imageLabel} />
              </div>
              <div className="flex flex-col justify-center gap-4 p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm text-gray-600">{project.category}</span>
                  <StatusBadge status={project.status} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{project.title}</h3>
                <p className="text-gray-700">{project.summary}</p>
                <TagList tags={project.tags} />
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="rounded-md bg-black px-4 py-2 text-sm text-white hover:bg-gray-800"
                  >
                    View case study<span className="sr-only">: {project.title}</span>
                  </Link>
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div id="other-projects" className="scroll-mt-20">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Other projects</h2>
          <p className="mb-8 max-w-2xl text-gray-700">
            Earlier work, collaborations and works in progress.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {additionalProjects.map((project) => (
              <CompactCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
