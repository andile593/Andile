import { useState } from "react";
import { Link } from "wouter";
import { statusLabels, type Project, type ProjectStatus } from "@/lib/projects";

export function ProjectImage({
  src,
  title,
  noUi,
  label,
}: {
  src?: string;
  title: string;
  noUi?: boolean;
  label?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (noUi || !src || failed) {
    return (
      <div
        role="img"
        aria-label={noUi ? `${title} is a backend project with no user interface` : `${title} screenshot to be added`}
        className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-gray-900"
      >
        <span className="font-mono text-sm text-gray-300">{noUi ? "</>" : ""}</span>
        <span className="text-xs uppercase tracking-widest text-gray-300">{title}</span>
        {noUi && <span className="text-xs text-gray-400">Code-only project</span>}
      </div>
    );
  }

  return (
    <div className="relative">
      <img
        src={src}
        alt={`${label ? label + " for" : "Screenshot of"} ${title}`}
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        className="aspect-video w-full object-cover object-top"
        onError={() => setFailed(true)}
      />
      {label && (
        <span className="absolute left-3 top-3 rounded bg-black/80 px-2 py-1 text-xs text-white">
          {label}
        </span>
      )}
    </div>
  );
}

const statusStyles: Record<ProjectStatus, string> = {
  deployed: "bg-green-50 text-green-900 border-green-200",
  maintained: "bg-green-50 text-green-900 border-green-200",
  "in-development": "bg-amber-50 text-amber-900 border-amber-200",
  portfolio: "bg-gray-100 text-gray-800 border-gray-200",
  design: "bg-gray-100 text-gray-800 border-gray-200",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((tag) => (
        <li key={tag} className="rounded-md bg-gray-100 px-2.5 py-1 text-xs text-gray-800">
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  const base =
    "rounded-md px-4 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";
  return (
    <div className="flex flex-wrap gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} bg-black text-white hover:bg-gray-800`}
        >
          Live demo<span className="sr-only"> of {project.title} (opens in a new tab)</span>
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} border border-gray-900 text-gray-900 hover:bg-gray-100`}
        >
          GitHub<span className="sr-only"> repository for {project.title} (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

/** Compact card used for the secondary tier and the /projects archive. */
export function CompactCard({ project }: { project: Project }) {
  const hasCaseStudy = Boolean(project.caseStudy);
  return (
    <article className="project-card flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white">
      <ProjectImage src={project.image} title={project.title} noUi={project.noUi} label={project.imageLabel} />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
          <StatusBadge status={project.status} />
        </div>
        <p className="mb-4 flex-1 text-sm text-gray-700">{project.summary}</p>
        <div className="mb-4">
          <TagList tags={project.tags.slice(0, 5)} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {hasCaseStudy && (
            <Link
              href={`/projects/${project.slug}`}
              className="rounded-md bg-black px-4 py-2 text-sm text-white hover:bg-gray-800"
            >
              View case study
            </Link>
          )}
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
