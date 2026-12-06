function AboutMe() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-sm text-teal-700 font-medium tracking-wide mb-2">
            About
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-ink tracking-tight">
            Building products people can actually use
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-14 items-start">
          <div className="flex justify-center lg:justify-start">
            <div className="w-44 h-44 md:w-52 md:h-52 rounded-2xl overflow-hidden border border-ink/15 shadow-xl shadow-ink/20">
              <img
                src="/me.jpg"
                alt="Daniel Tadesse"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-5 text-ink/85 leading-relaxed">
            <p className="text-lg text-ink">
              Engineering student at AASTU and independent software developer.
              I work across the full stack — interfaces, APIs, databases,
              auth, and deployment — with a bias toward shipping and learning
              from real users.
            </p>

            <p>
              My main product is{" "}
              <span className="text-ink font-medium">Tably</span>, a
              multi-tenant restaurant platform. Alongside it I build systems
              like{" "}
              <span className="text-ink font-medium">ContextVault</span>{" "}
              (long-term memory for AI agents) and{" "}
              <span className="text-ink font-medium">MailDesk</span>, while
              keeping engineering fundamentals sharp through focused full-stack
              projects.
            </p>

            <ul className="pt-2 space-y-2.5 text-sm text-ink/75">
              <li className="flex gap-3">
                <span className="text-teal-700 mt-0.5">—</span>
                <span>Learn best by building, breaking things, and fixing them</span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-700 mt-0.5">—</span>
                <span>
                  Stack: React, Next.js, TypeScript, FastAPI, Django, PostgreSQL,
                  pgvector, Supabase
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-teal-700 mt-0.5">—</span>
                <span>Turning ideas into software people can actually use</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
