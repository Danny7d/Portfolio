"use client";

function Hero() {
  return (
    <section className="min-h-[88vh] flex items-center justify-center relative overflow-hidden pt-8 pb-16">
      {/* Soft ambient glow — static, not animated */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-cyan-500/5 blur-3xl" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="relative inline-block">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden border border-white/10 ring-1 ring-white/5 shadow-2xl shadow-black/40">
              <img
                src="/me.jpg"
                alt="Daniel Tadesse"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <p className="text-sm md:text-base text-cyan-400/90 font-medium tracking-wide mb-4">
          Full-stack engineer · Building in public
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-5">
          Daniel Tadesse
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
          I design and ship end-to-end products — from multi-tenant SaaS to
          agent memory infrastructure. Architecture, backend, frontend, and
          the hard product decisions in between.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-white text-gray-950 font-semibold text-sm tracking-wide hover:bg-gray-100 transition-colors duration-200"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3 rounded-xl border border-white/15 text-gray-200 font-medium text-sm tracking-wide hover:border-white/30 hover:bg-white/5 transition-colors duration-200"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
