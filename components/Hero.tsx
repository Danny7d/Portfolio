"use client";

import PondRipple from "./PondRipple";

function Hero() {
  return (
    <section className="min-h-[88vh] flex items-center justify-center relative overflow-hidden pt-8 pb-16">
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]">
        <PondRipple />
      </div>
      {/* Warm sun + cool water glow */}
      <div className="pointer-events-none absolute top-1/4 left-[20%] w-[420px] h-[420px] rounded-full bg-coral/25 blur-3xl" />
      <div className="pointer-events-none absolute top-[35%] right-[15%] w-[480px] h-[400px] rounded-full bg-teal-400/25 blur-3xl" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="relative inline-block">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden border border-ink/15 ring-1 ring-ink/10 shadow-2xl shadow-ink/20">
              <img
                src="/me.jpg"
                alt="Daniel Tadesse"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <p className="text-sm md:text-base text-teal-700 font-medium tracking-wide mb-4">
          Full-stack engineer · Building in public
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-ink mb-5">
          Daniel{" "}
          <span className="bg-gradient-to-r from-teal-700 to-cyan-600 bg-clip-text text-transparent">
            Tadesse
          </span>
        </h1>

        <p className="text-lg md:text-xl text-ink/85 max-w-2xl mx-auto leading-relaxed mb-10">
          I design and ship end-to-end products — from multi-tenant SaaS to
          agent memory infrastructure. Architecture, backend, frontend, and
          the hard product decisions in between.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-coral text-ink font-semibold text-sm tracking-wide shadow-lg shadow-coral/30 hover:brightness-95 transition-colors duration-200"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3 rounded-xl border border-ink/25 text-ink font-medium text-sm tracking-wide hover:border-ink/40 hover:bg-ink/5 transition-colors duration-200"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
