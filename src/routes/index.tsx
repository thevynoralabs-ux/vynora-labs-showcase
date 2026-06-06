import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import heroRender from "@/assets/hero-render.jpg";
import automationGraph from "@/assets/automation-graph.jpg";
import productEther from "@/assets/product-ether.jpg";
import productAura from "@/assets/product-aura.jpg";
import { WebCodeVisual, MobileVisual, NeuralVisual, AutomationVisual } from "@/components/service-visuals";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vynora Labs — Building Products. Delivering Solutions." },
      {
        name: "description",
        content:
          "Vynora Labs is a software studio engineering high-performance web, mobile, AI, and automation systems for forward-thinking teams.",
      },
      { property: "og:title", content: "Vynora Labs — Building Products. Delivering Solutions." },
      {
        property: "og:description",
        content:
          "A software studio crafting precision-engineered web, mobile, AI, and automation products.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black selection:bg-purple-300 selection:text-zinc-950">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-black/60 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="#top" className="flex items-baseline gap-1 text-lg font-semibold tracking-tight">
            <span className="iridescent-text">Vynora</span>
            <span className="text-zinc-300">Labs</span>
            <sup className="text-[10px] text-purple-400">®</sup>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#top" className="text-sm text-zinc-100 transition-colors hover:text-purple-300">
              Home
            </a>
            <a href="#services" className="text-sm text-zinc-400 transition-colors hover:text-purple-300">
              Services
            </a>
            <a href="#products" className="text-sm text-zinc-400 transition-colors hover:text-purple-300">
              Products
            </a>
            <a href="#why" className="text-sm text-zinc-400 transition-colors hover:text-purple-300">
              Expertise
            </a>
          </div>
          <a
            href="#contact"
            className="text-sm font-medium text-zinc-100 transition-colors hover:text-purple-300"
          >
            Contact Us
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section id="top" className="relative isolate overflow-hidden px-6 pb-40 pt-32 sm:pb-56 md:pb-80 md:pt-48">
        {/* Liquid ribbon background */}
        <img
          src={heroRender}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-4 z-0 w-full select-none object-cover opacity-90 [mask-image:linear-gradient(to_top,black_60%,transparent_100%)] md:-bottom-32 md:translate-y-12"
        />


        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(168,85,247,0.18),transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-7xl text-center">
          <div className="reveal mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 backdrop-blur-md">
            <span className="grid size-5 place-items-center rounded-md bg-gradient-to-br from-purple-400 to-purple-700 text-[10px]">
              ⚡
            </span>
            <span className="text-xs text-zinc-300">Used by founders. Loved by devs.</span>
          </div>
          <h1 className="reveal mx-auto mb-8 max-w-[20ch] text-balance text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl lg:text-[96px]">
            <span className="iridescent-text">Building Products.</span>
            <br />
            <span className="iridescent-text">Delivering Solutions.</span>
          </h1>
          <p
            className="reveal mx-auto mb-12 max-w-[52ch] text-pretty text-base text-zinc-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] md:text-lg"
            style={{ animationDelay: "120ms", textShadow: "0 2px 20px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.8)" }}
          >
            We turn bold ideas into modern web, mobile, AI and automation systems that don&apos;t just
            look amazing — they grow your business fast.
          </p>
          <div
            className="reveal mb-20 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: "200ms" }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 text-sm font-medium text-zinc-950 shadow-[0_10px_40px_-10px_rgba(168,85,247,0.6)] transition-all hover:scale-[1.02]"
            >
              Get In Touch
              <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-purple-400 to-purple-600 transition-transform group-hover:rotate-45">
                <svg className="size-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative z-10 px-6 py-32 md:py-40">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500">
                Core Expertise
              </span>
              <h2 className="iridescent-text max-w-[20ch] text-balance text-4xl font-semibold tracking-tight md:text-5xl">
                Four disciplines. One uncompromising standard.
              </h2>
            </div>
            <p className="max-w-sm text-pretty text-zinc-400">
              From foundational platforms to autonomous systems, every engagement is engineered with the
              same attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:gap-6 lg:grid-cols-12">
            {/* Web Development — large, left */}
            <div className="reveal md:col-span-6 lg:col-span-7 lg:row-span-2">
              <article className="bento-card group flex h-full min-h-[460px] flex-col overflow-hidden p-8 md:p-10">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <span className="mb-3 block text-[10px] font-medium uppercase tracking-[0.25em] text-purple-300/70">
                      01 — Web Development
                    </span>
                    <h3 className="max-w-[18ch] text-balance text-3xl font-medium tracking-tight md:text-4xl">
                      Web Architecture & Future-Proof Platforms
                    </h3>
                  </div>
                </div>
                <div className="mb-6 min-h-[200px] flex-1">
                  <WebCodeVisual />
                </div>
                <p className="max-w-[44ch] text-pretty text-sm text-zinc-400 md:text-base">
                  From headless architectures to real-time interactive systems, we build foundations that scale with your vision.
                </p>
              </article>
            </div>

            {/* Mobile — top right */}
            <div className="reveal md:col-span-3 lg:col-span-5" style={{ animationDelay: "80ms" }}>
              <article className="bento-card group flex h-full min-h-[220px] flex-row items-stretch gap-6 overflow-hidden p-6 md:p-8">
                <div className="flex flex-1 flex-col justify-between">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.25em] text-purple-300/70">
                    02 — Mobile
                  </span>
                  <div>
                    <h3 className="mb-2 text-2xl font-medium tracking-tight">Mobile Apps</h3>
                    <p className="text-pretty text-sm leading-relaxed text-zinc-400">
                      Native performance, seamless UX. iOS and Android, zero compromise.
                    </p>
                  </div>
                </div>
                <div className="w-[140px] shrink-0">
                  <MobileVisual />
                </div>
              </article>
            </div>

            {/* AI — mid right */}
            <div className="reveal md:col-span-3 lg:col-span-5" style={{ animationDelay: "120ms" }}>
              <article className="bento-card group flex h-full min-h-[220px] flex-col overflow-hidden p-6 md:p-8">
                <div className="mb-4 flex items-center justify-between">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.25em] text-purple-300/70">
                    03 — Intelligence
                  </span>
                  <span className="font-mono text-[10px] text-zinc-600">/neural</span>
                </div>
                <div className="mb-4 min-h-[110px] flex-1">
                  <NeuralVisual />
                </div>
                <div>
                  <h3 className="mb-1 text-2xl font-medium tracking-tight">AI Agents</h3>
                  <p className="text-pretty text-sm leading-relaxed text-zinc-400">
                    Custom LLM integrations and intelligent agents for end-to-end cognitive workflows.
                  </p>
                </div>
              </article>
            </div>

            {/* Automation — full width bottom */}
            <div className="reveal md:col-span-6 lg:col-span-12" style={{ animationDelay: "160ms" }}>
              <article className="bento-card group flex h-full min-h-[240px] flex-col items-stretch gap-6 overflow-hidden p-8 md:flex-row md:p-10">
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <span className="mb-3 block text-[10px] font-medium uppercase tracking-[0.25em] text-purple-300/70">
                      04 — Automation
                    </span>
                    <h3 className="mb-3 text-3xl font-medium tracking-tight">Intelligent Automation</h3>
                    <p className="max-w-[48ch] text-pretty text-zinc-400">
                      Eliminating operational friction through custom middleware and autonomous service orchestration.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Zapier", "n8n", "Webhooks", "Cron", "LLM Tools"].map((t) => (
                      <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-widest text-zinc-400">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="min-h-[180px] w-full md:w-1/2">
                  <AutomationVisual />
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="relative z-10 px-6 py-32 md:py-40">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-16 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
            <div className="max-w-[44ch]">
              <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500">
                Our Products
              </span>
              <h2 className="iridescent-text mb-6 text-balance text-5xl font-semibold tracking-tight md:text-6xl">
                Internal Labs.
              </h2>
              <p className="text-pretty text-lg text-zinc-400">
                We don&apos;t just build for others. We incubate our own suite of tools designed to solve
                the problems we encounter every day.
              </p>
            </div>
            <span className="font-mono text-sm uppercase tracking-widest text-zinc-600">
              Coming Winter 2026
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {[
              {
                title: "Project Ether",
                desc: "The ultimate command center for distributed engineering teams.",
                img: productEther,
                badge: "Q4 2026",
              },
              {
                title: "Aura Insights",
                desc: "Predictive analytics powered by proprietary neural architectures.",
                img: productAura,
                badge: "Private Beta",
              },
            ].map((p, i) => (
              <article
                key={p.title}
                className="reveal group cursor-default"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="mb-8 overflow-hidden rounded-[24px] bg-zinc-900 outline outline-1 -outline-offset-1 outline-white/5">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h4 className="mb-2 text-xl font-medium tracking-tight">{p.title}</h4>
                    <p className="text-sm text-zinc-500">{p.desc}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-zinc-400">
                    {p.badge}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="why" className="relative z-10 border-y border-white/5 px-6 py-32 md:py-40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-12 md:grid-cols-4">
          {[
            { n: "42", l: "Products Shipped" },
            { n: "9", l: "Fortune 500 Partners" },
            { n: "12ms", l: "Average Latency" },
            { n: "100%", l: "In-House Talent" },
          ].map((s, i) => (
            <div key={s.l} className="reveal" style={{ animationDelay: `${i * 80}ms` }}>
              <p className="iridescent-text mb-2 text-5xl font-semibold tracking-tighter md:text-6xl">{s.n}</p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 px-6 py-32 md:py-48">
        <div className="reveal glass-card relative z-10 mx-auto max-w-3xl rounded-[32px] p-10 ring-1 ring-white/10 md:p-20">
          <div className="mb-12 text-center md:mb-16">
            <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500">
              Contact
            </span>
            <h2 className="iridescent-text mb-4 text-5xl font-semibold tracking-tight">Inquire.</h2>
            <p className="text-zinc-400">Secure a consultation for your next venture.</p>
          </div>

          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-2">
                <label className="block px-1 text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500">
                  Identity
                </label>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border-b border-zinc-800 bg-transparent py-3 text-sm transition-colors focus:border-zinc-100 focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="block px-1 text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500">
                  Contact
                </label>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border-b border-zinc-800 bg-transparent py-3 text-sm transition-colors focus:border-zinc-100 focus:outline-none"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block px-1 text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500">
                The Brief
              </label>
              <textarea
                placeholder="How can we help?"
                rows={3}
                className="w-full resize-none border-b border-zinc-800 bg-transparent py-3 text-sm transition-colors focus:border-zinc-100 focus:outline-none"
              />
            </div>
            <div className="flex justify-center pt-6">
              <button
                type="submit"
                className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-8 pr-2 text-sm font-medium text-zinc-950 shadow-[0_10px_40px_-10px_rgba(168,85,247,0.6)] transition-all hover:scale-[1.02]"
              >
                Send Inquiry
                <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-purple-400 to-purple-600 transition-transform group-hover:rotate-45">
                  <svg className="size-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </span>
              </button>
            </div>
          </form>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-1/2 z-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-purple-500/20 blur-[120px]" />
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 px-6 py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium tracking-tight">Vynora Labs</span>
            <span className="font-mono text-xs text-zinc-600">© 2026</span>
          </div>
          <div className="flex gap-10">
            {["Twitter", "LinkedIn", "GitHub"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-zinc-100"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
