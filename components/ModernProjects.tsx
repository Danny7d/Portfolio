function ModernProjects() {
  const projects = [
    {
      name: "Tably",
      tagline: "Restaurant SaaS",
      description:
        "Multi-tenant restaurant management for Ethiopian restaurants — QR ordering, kitchen display, multi-branch admin, and AI review insights. Full product cycle from architecture to GTM.",
      highlights: [
        "QR ordering with zero-download customer experience",
        "Multi-tenant architecture with branch-level isolation",
        "Kitchen Display System + live order lifecycle",
        "Marketing site + SEO + conversion-focused landing",
      ],
      stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Gemini AI"],
      liveUrl: "https://tably.site",
      githubUrl: "https://github.com/Danny7d/Tably",
      accent: "bg-orange-500",
      button: "bg-orange-500 hover:bg-orange-400",
    },
    {
      name: "ContextVault",
      tagline: "Agent memory infrastructure",
      description:
        "Long-term memory for AI agents. Control plane for apps and agents; data plane with hybrid vector + full-text search, subject isolation, and secure API keys — so context persists without leaking across tenants.",
      highlights: [
        "Hybrid retrieval (pgvector + FTS + Reciprocal Rank Fusion)",
        "Default-deny per-namespace agent permissions",
        "Peppered HMAC API keys, session + CSRF, rate limiting",
        "Pluggable embeddings (OpenAI / Gemini)",
      ],
      stack: ["FastAPI", "Next.js", "PostgreSQL", "pgvector", "Python"],
      liveUrl: "https://contextvault-rho.vercel.app",
      githubUrl: "https://github.com/Danny7d/ContextVault",
      accent: "bg-violet-500",
      button: "bg-violet-500 hover:bg-violet-400",
    },
    {
      name: "MailDesk",
      tagline: "Email platform",
      description:
        "No-code email on Resend. Connect an API key once, then send and receive from a Gmail-style inbox — with encrypted keys at rest, multi-tenant isolation, and webhook-verified inbound mail.",
      highlights: [
        "AES-256-GCM encrypted Resend keys (never in the browser)",
        "Inbound email via webhooks + read/unread state",
        "Per-user isolation and bcrypt auth",
        "Composer + sent history with delivery status",
      ],
      stack: ["Next.js", "TypeScript", "Prisma", "Supabase", "Resend"],
      liveUrl: "https://inbound.tably.site",
      githubUrl: "https://github.com/Danny7d/MailDesk",
      accent: "bg-indigo-500",
      button: "bg-indigo-500 hover:bg-indigo-400",
    },
    {
      name: "Spotter",
      tagline: "Weather-aware routing",
      description:
        "Truck routing that factors weather risk. Alternative routes, checkpoint forecasts, load-aware risk classification, ranked recommendations, and a forecast slider on the map.",
      highlights: [
        "Mapbox alternatives + checkpoint weather sampling",
        "Risk engine with load rules and lexicographic ranking",
        "0–48h corridor forecast overlay + slider",
        "110 backend tests on risk, ranking, and API contracts",
      ],
      stack: ["React", "TypeScript", "Django", "DRF", "Mapbox"],
      liveUrl: "https://spotter-weather-routing-frontend.vercel.app/",
      githubUrl: "https://github.com/Danny7d/Spotter-Weather-Routing",
      accent: "bg-sky-500",
      button: "bg-sky-500 hover:bg-sky-400",
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-sm text-cyan-400/90 font-medium tracking-wide mb-2">
            Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">
            Featured projects
          </h2>
          <p className="text-gray-400 max-w-xl">
            Products and systems I designed, built, and shipped end to end.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.map((project) => (
            <article
              key={project.name}
              className="group flex flex-col rounded-2xl border border-white/8 bg-white/[0.03] p-6 md:p-7 hover:border-white/15 hover:bg-white/[0.045] transition-colors duration-200"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${project.accent} shrink-0`}
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {project.name}
                    </h3>
                    <p className="text-sm text-gray-500">{project.tagline}</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-emerald-400/90 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-full shrink-0">
                  Live
                </span>
              </div>

              <p className="text-[15px] text-gray-300 leading-relaxed mb-5">
                {project.description}
              </p>

              <ul className="space-y-2 mb-5 flex-1">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-gray-400"
                  >
                    <span className="text-gray-600 mt-0.5 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs text-gray-400 rounded-md bg-white/5 border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-2.5 mt-auto">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 text-center py-2.5 text-sm font-medium text-white rounded-lg transition-colors duration-150 ${project.button}`}
                >
                  Live demo
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-2.5 text-sm font-medium text-gray-300 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/5 transition-colors duration-150"
                >
                  Source
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ModernProjects;
