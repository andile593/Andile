import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { CompactCard } from "@/components/ProjectParts";
import { projects } from "@/lib/projects";

export default function AllProjects() {
  useEffect(() => {
    document.title = "All projects | Andile Mhlanga";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="px-6 pb-16 pt-32">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">Projects</p>
          <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900">All projects</h1>
          <p className="mb-12 max-w-2xl text-gray-700">
            Featured projects come first, followed by earlier work, collaborations and works in
            progress.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <CompactCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
