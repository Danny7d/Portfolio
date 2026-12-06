import Link from "next/link";

function ModernFooter() {
  const socialLinks = [
    { name: "GitHub", url: "https://github.com/Danny7d" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/danny0988lewis/",
    },
    { name: "Email", url: "mailto:danny0988lewis@gmail.com" },
  ];

  const projectLinks = [
    { name: "Tably", url: "https://github.com/Danny7d/Tably" },
    { name: "ContextVault", url: "https://github.com/Danny7d/ContextVault" },
    { name: "MailDesk", url: "https://github.com/Danny7d/MailDesk" },
    {
      name: "Spotter",
      url: "https://github.com/Danny7d/Spotter-Weather-Routing",
    },
  ];

  return (
    <footer className="border-t border-white/8 mt-8">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white text-gray-950 flex items-center justify-center font-bold text-sm">
                DT
              </div>
              <div>
                <p className="text-white font-medium text-sm">Daniel Tadesse</p>
                <p className="text-gray-500 text-xs">Full-stack engineer</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Building products end to end — architecture, backend, frontend,
              and shipping.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              On this site
            </p>
            <div className="flex flex-col gap-2">
              {[
                { name: "Projects", path: "#projects" },
                { name: "Skills", path: "#skills" },
                { name: "About", path: "#about" },
                { name: "Contact", path: "#contact" },
              ].map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
              Projects
            </p>
            <div className="flex flex-col gap-2">
              {projectLinks.map((project) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {project.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-white/8">
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-white transition-colors"
              >
                {social.name}
              </a>
            ))}
          </div>
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Daniel Tadesse
          </p>
        </div>
      </div>
    </footer>
  );
}

export default ModernFooter;
