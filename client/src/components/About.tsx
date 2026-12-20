export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-gray-50 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-gray-600">About</p>
            <h2 className="text-4xl font-bold leading-tight text-gray-900">
              Self-taught, building and maintaining real applications
            </h2>
          </div>
          <div className="space-y-5 text-gray-700">
            <p>
              I started learning to code in 2022 and have been building web applications since,
              both on my own and with other developers. I've taken projects from idea through
              deployment and kept them running afterwards.
            </p>
            <p>
              I work across the stack: React, Next.js and TypeScript on the frontend; Node.js,
              Express and REST APIs on the backend; PostgreSQL, MongoDB and SQL Server for data.
            </p>
            <p>
              I'm currently deepening my C# and .NET skills through EduGate, a school discovery and
              registration platform I'm building with ASP.NET Core and Entity Framework Core.
            </p>
            <p>
              I use AI-assisted tools such as Claude Code in my workflow, and I review, test and
              validate everything they produce before it ships.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
