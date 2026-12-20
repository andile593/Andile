const steps = [
  { title: "Understand the problem first", body: "I clarify what needs solving and for whom before choosing tools or writing code." },
  { title: "Break work into components", body: "Small, well-defined pieces are easier to build, test and change." },
  { title: "Design for maintainability and security", body: "Validation, access control and data integrity are considered up front, not added later." },
  { title: "Use Git properly", body: "Version control, focused commits and branches, including in collaborative repositories." },
  { title: "Test what matters", body: "Important logic and critical paths get automated tests, and CI where it adds value." },
  { title: "Review AI-generated code", body: "AI tools speed me up, but I read, test and validate their output rather than accepting it blindly." },
  { title: "Keep improving", body: "I return to existing projects to refine them and learn from what I'd do differently." },
];

export default function Approach() {
  return (
    <section id="approach" className="scroll-mt-20 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">Approach</p>
          <h2 className="text-4xl font-bold leading-tight text-gray-900">How I work</h2>
        </div>
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-gray-200 p-6">
              <span aria-hidden="true" className="mb-3 block text-sm font-semibold text-gray-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-2 font-bold text-gray-900">{step.title}</h3>
              <p className="text-sm text-gray-700">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
