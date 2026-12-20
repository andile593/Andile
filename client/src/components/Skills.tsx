const skillCategories = [
  {
    title: "Frontend Development",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS", "Redux Toolkit", "Figma (UI design)"],
  },
  {
    title: "Backend Development",
    items: ["Node.js", "Express.js", "REST APIs", "JWT authentication", "Socket.io (real-time updates)", "Zod validation", "Python (automation scripts)"],
    growing: ["C#", "ASP.NET Core"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "Prisma", "Supabase"],
    growing: ["SQL Server", "Entity Framework Core"],
  },
  {
    title: "DevOps and Deployment",
    items: ["Git & GitHub", "GitHub Actions", "Docker", "Vercel", "Railway", "Render"],
  },
  {
    title: "AI-assisted Development",
    items: ["Claude Code", "LLM API integration (Google Gemini)", "Validating model output with schemas", "Reviewing and testing AI-generated code"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">Skills</p>
          <h2 className="mb-4 text-4xl font-bold leading-tight text-gray-900">Technical skills</h2>
          <p className="max-w-2xl text-gray-700">
            Technologies I've used in the projects above. C# and .NET are an area of growing
            specialisation, marked below.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.title} className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold text-gray-900">{category.title}</h3>
              <ul className="space-y-2 text-gray-800">
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                {category.growing?.map((item) => (
                  <li key={item}>
                    {item}{" "}
                    <span className="ml-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-900 border border-amber-200">
                      Growing
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
