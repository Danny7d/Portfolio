"use client";

function ModernSkills() {
  const skillGroups = [
    {
      title: "Frontend",
      items: [
        "React & Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Vite",
        "Mapbox GL / interactive maps",
      ],
    },
    {
      title: "Backend & APIs",
      items: [
        "FastAPI & Django / DRF",
        "Python & TypeScript backends",
        "REST APIs & multi-tenant design",
        "Auth (sessions, CSRF, API keys)",
        "Webhooks, rate limiting, idempotency",
      ],
    },
    {
      title: "Data & Infra",
      items: [
        "PostgreSQL & pgvector",
        "Supabase & Prisma",
        "SQLAlchemy / Alembic",
        "Hybrid search (vector + full-text)",
        "Embeddings (OpenAI, Gemini)",
      ],
    },
    {
      title: "Tools & Delivery",
      items: [
        "Git & GitHub",
        "Vercel & Render",
        "Docker (local dev)",
        "Product thinking & shipping",
        "Building in public",
      ],
    },
  ];

  const extra = [
    "Argon2 / secure hashing",
    "NextAuth",
    "Zod",
    "pytest",
    "Telegram Bots",
    "SEO basics",
    "Linux",
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-sm text-cyan-400/90 font-medium tracking-wide mb-2">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">
            Technical skills
          </h2>
          <p className="text-gray-400 max-w-xl">
            What I use to design, build, and ship real products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-white/8 bg-white/[0.03] p-6"
            >
              <h3 className="text-sm font-semibold text-white mb-4 tracking-wide">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-gray-400 leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-white/8 bg-white/[0.02] p-6">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">
            Also comfortable with
          </h3>
          <div className="flex flex-wrap gap-2">
            {extra.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs text-gray-400 rounded-lg bg-white/5 border border-white/5"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ModernSkills;
