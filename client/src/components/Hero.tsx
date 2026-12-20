import { FaGithub, FaLinkedin } from "react-icons/fa";

const profileImage = "/profile.png";
const GITHUB_URL = "https://github.com/andile593";
const LINKEDIN_URL = "https://www.linkedin.com/in/andile-mhlanga20/";

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="px-6 pb-16 pt-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">
              Andile Mhlanga
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
              Full-Stack Developer Building Practical Software Solutions
            </h1>
            <p className="mb-8 max-w-xl text-lg text-gray-700">
              I'm a self-taught full-stack developer focused on building practical web
              applications, backend systems and AI-assisted solutions. I enjoy solving real-world
              problems through thoughtful engineering, clean architecture and continuous learning.
            </p>
            <div className="mb-6 flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("projects")}
                className="rounded-md bg-black px-6 py-3 text-white transition-colors hover:bg-gray-800"
              >
                View Projects
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="rounded-md border-2 border-black px-6 py-3 text-black transition-colors hover:bg-black hover:text-white"
              >
                Contact Me
              </button>
            </div>
            <div className="flex gap-5 text-sm">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-700 hover:text-black"
              >
                <FaGithub aria-hidden="true" className="h-4 w-4" /> GitHub
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-700 hover:text-black"
              >
                <FaLinkedin aria-hidden="true" className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="grid-overlay relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
              <img
                src={profileImage}
                alt="Andile Mhlanga"
                width={640}
                height={640}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
