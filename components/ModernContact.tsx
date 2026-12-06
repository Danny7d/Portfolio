function ModernContact() {
  const contactMethods = [
    {
      name: "Email",
      value: "danny0988lewis@gmail.com",
      url: "mailto:danny0988lewis@gmail.com",
      description: "Best for opportunities and projects",
    },
    {
      name: "GitHub",
      value: "github.com/Danny7d",
      url: "https://github.com/Danny7d",
      description: "Code and open work",
    },
    {
      name: "LinkedIn",
      value: "linkedin.com/in/danny0988lewis",
      url: "https://www.linkedin.com/in/danny0988lewis/",
      description: "Professional profile",
    },
    {
      name: "Phone",
      value: "+251 937 505 084",
      url: "tel:+251937505084",
      description: "Calls and messages",
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-sm text-cyan-400/90 font-medium tracking-wide mb-2">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">
            Get in touch
          </h2>
          <p className="text-gray-400 max-w-xl">
            Open to full-stack roles, freelance work, and collaborations. Reach
            out through any channel below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {contactMethods.map((method) => (
            <a
              key={method.name}
              href={method.url}
              target={method.url.startsWith("http") ? "_blank" : undefined}
              rel={
                method.url.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="rounded-2xl border border-white/8 bg-white/[0.03] p-5 hover:border-white/15 hover:bg-white/[0.05] transition-colors duration-150"
            >
              <p className="text-sm font-medium text-white mb-1">
                {method.name}
              </p>
              <p className="text-sm text-gray-300 mb-2 break-all">
                {method.value}
              </p>
              <p className="text-xs text-gray-500">{method.description}</p>
            </a>
          ))}
        </div>

        <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-white font-medium mb-1">
              Available for full-stack work
            </p>
            <p className="text-sm text-gray-400">
              Freelance projects and end-to-end product builds.
            </p>
          </div>
          <a
            href="mailto:danny0988lewis@gmail.com"
            className="inline-flex justify-center px-6 py-2.5 rounded-lg bg-white text-gray-950 text-sm font-semibold hover:bg-gray-100 transition-colors"
          >
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}

export default ModernContact;
