import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const links = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "approach", label: "Approach" },
  { id: "contact", label: "Contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, navigate] = useLocation();

  const goTo = (id: string) => {
    setIsOpen(false);
    if (location !== "/") {
      navigate(`/#${id}`);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Scroll to a hash target after arriving from another route.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const timer = setTimeout(
      () => document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }),
      100,
    );
    return () => clearTimeout(timer);
  }, []);

  const linkClass = "text-gray-700 transition-colors hover:text-gray-900";

  return (
    <nav
      aria-label="Main"
      className="fixed left-0 right-0 top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          <button onClick={() => goTo("hero")} className="text-xl font-bold text-gray-900">
            Andile Mhlanga
          </button>

          <div className="hidden items-center space-x-8 md:flex">
            {links.map((l) => (
              <button key={l.id} onClick={() => goTo(l.id)} className={linkClass}>
                {l.label}
              </button>
            ))}
            <a
              href="/Andile_Mhlanga_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-black px-4 py-2 text-sm text-white transition-colors hover:bg-gray-800"
            >
              Resume
            </a>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div id="mobile-menu" className="mt-4 border-t border-gray-200 pb-4 md:hidden">
            <div className="flex flex-col space-y-4 pt-4">
              {links.map((l) => (
                <button key={l.id} onClick={() => goTo(l.id)} className={`text-left ${linkClass}`}>
                  {l.label}
                </button>
              ))}
              <a
                href="/Andile_Mhlanga_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-fit rounded-md bg-black px-4 py-2 text-sm text-white hover:bg-gray-800"
              >
                Resume
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
