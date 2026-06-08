import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import heroRender from "@/assets/hero-render.jpg";
import ceoPhoto from "@/assets/ceo.png";
import cfoPhoto from "@/assets/cfo.png";
import office1 from "@/assets/office1.png";
import office2 from "@/assets/office2.png";
import office3 from "@/assets/office3.png";
import { OurSpaceCarousel } from "@/components/our-space-carousel";
import {
  WebCodeVisual,
  MobileVisual,
  NeuralVisual,
  AutomationVisual,
  WebDevFeatureList,
} from "@/components/service-visuals";
import {
  NexusProductVisual,
  OrionProductVisual,
  PrismProductVisual,
  VertexProductVisual,
} from "@/components/product-visuals";

export const Route = createFileRoute("/")({
  component: Index,
});

const FORMSPREE_ENDPOINT = "https://formspree.io/f/maqzqkev";

function Index() {
  useReveal();
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactFeedback, setContactFeedback] = useState<"success" | "error" | null>(null);

  async function handleContactSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setContactFeedback(null);
    setContactSubmitting(true);
    const form = e.currentTarget;
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setContactFeedback("success");
        form.reset();
      } else {
        setContactFeedback("error");
      }
    } catch {
      setContactFeedback("error");
    } finally {
      setContactSubmitting(false);
    }
  }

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
            <a
              href="#top"
              className="text-sm text-zinc-100 transition-colors hover:text-purple-300"
            >
              Home
            </a>
            <a
              href="#services"
              className="text-sm text-zinc-400 transition-colors hover:text-purple-300"
            >
              Services
            </a>
            <a
              href="#products"
              className="text-sm text-zinc-400 transition-colors hover:text-purple-300"
            >
              Products
            </a>
            <a
              href="#why"
              className="text-sm text-zinc-400 transition-colors hover:text-purple-300"
            >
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
      <section
        id="top"
        className="relative isolate overflow-hidden px-6 pb-40 pt-32 sm:pb-56 md:pb-96 md:pt-48"
      >
        {/* Liquid ribbon background */}
        <img
          src={heroRender}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-4 z-0 w-full select-none object-cover opacity-90 [mask-image:linear-gradient(to_top,black_60%,transparent_100%)] md:-bottom-40 md:translate-y-28 lg:translate-y-36"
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
            className="reveal mx-auto mb-12 max-w-[52ch] text-pretty font-['Plus_Jakarta_Sans',ui-sans-serif,sans-serif] text-base font-normal leading-relaxed tracking-[0.01em] text-zinc-300 md:text-lg md:leading-relaxed"
            style={{ animationDelay: "120ms" }}
          >
            We turn bold ideas into modern web, mobile, AI and automation systems that don&apos;t
            just look amazing, they grow your business fast.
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
                <svg
                  className="size-4 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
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
          <div className="reveal mb-20 flex flex-col items-start justify-between gap-6 md:mb-28 md:flex-row md:items-end">
            <div>
              <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500">
                Core Expertise
              </span>
              <h2 className="iridescent-text max-w-[20ch] text-balance text-4xl font-semibold tracking-tight md:text-5xl">
                Four disciplines. One uncompromising standard.
              </h2>
            </div>
            <p className="max-w-sm text-pretty text-zinc-400">
              From foundational platforms to autonomous systems, every engagement is engineered with
              the same attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-6 md:gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Web Development — large, left; fills full row-span so no dead grid gap above Automation */}
            <div className="reveal flex min-h-0 md:col-span-6 lg:col-span-7 lg:row-span-2">
              <article className="bento-card group flex h-full min-h-0 w-full flex-col overflow-hidden p-8 md:p-10">
                <div className="mb-6 shrink-0 flex items-start justify-between gap-4">
                  <div>
                    <span className="mb-3 block text-[10px] font-medium uppercase tracking-[0.25em] text-purple-300/70">
                      01 — Web Development
                    </span>
                    <h3 className="max-w-[18ch] text-balance text-3xl font-medium tracking-tight md:text-4xl">
                      Web Architecture & Future-Proof Platforms
                    </h3>
                  </div>
                </div>
                <div className="mb-6 flex min-h-0 w-full min-w-0 flex-1 flex-col">
                  <div className="shrink-0">
                    <WebCodeVisual />
                  </div>
                  <WebDevFeatureList />
                </div>
                <p className="max-w-[44ch] shrink-0 text-pretty text-base leading-relaxed text-zinc-400">
                  From headless architectures to real-time interactive systems, we build foundations
                  that scale with your vision.
                </p>
              </article>
            </div>

            {/* Mobile + AI: one spanned cell on lg; AI row taller so neural graphic has vertical room */}
            <div className="grid min-h-0 grid-cols-1 gap-5 md:col-span-6 md:grid-cols-2 md:gap-6 lg:col-span-5 lg:row-span-2 lg:grid lg:grid-cols-1 lg:grid-rows-[minmax(0,1fr)_minmax(260px,1.65fr)] lg:gap-6">
              <div className="reveal min-h-0" style={{ animationDelay: "80ms" }}>
                <article className="bento-card group flex h-full min-h-[200px] flex-row items-start gap-5 overflow-hidden p-8 md:p-10">
                  <div className="flex min-h-0 flex-1 flex-col gap-3">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.25em] text-purple-300/70">
                      02 — Mobile
                    </span>
                    <div>
                      <h3 className="mb-2 text-2xl font-medium tracking-tight">Mobile Apps</h3>
                      <p className="text-pretty text-base leading-relaxed text-zinc-400">
                        Native performance, seamless UX. iOS and Android, zero compromise.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                        {["iOS", "Android", "React Native"].map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-500"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="w-[140px] shrink-0">
                    <MobileVisual />
                  </div>
                </article>
              </div>
              <div className="reveal min-h-0" style={{ animationDelay: "120ms" }}>
                <article className="bento-card group flex h-full min-h-[220px] flex-col overflow-hidden p-8 md:p-10">
                  <div className="mb-4 flex shrink-0 items-center justify-between">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.25em] text-purple-300/70">
                      03 — Intelligence
                    </span>
                    <span className="font-mono text-[10px] text-zinc-600">/neural</span>
                  </div>
                  <div className="mb-4 min-h-[200px] min-w-0 flex-1 lg:min-h-[260px]">
                    <NeuralVisual />
                  </div>
                  <div className="min-h-0 shrink-0">
                    <h3 className="mb-2 text-2xl font-medium tracking-tight">AI Agents</h3>
                    <p className="text-pretty text-base leading-relaxed text-zinc-400">
                      Custom LLM integrations and intelligent agents for end-to-end cognitive
                      workflows.
                    </p>
                  </div>
                </article>
              </div>
            </div>

            {/* Automation — full width bottom */}
            <div
              className="reveal md:col-span-6 lg:col-span-12"
              style={{ animationDelay: "160ms" }}
            >
              <article className="bento-card group flex h-full min-h-[240px] flex-col items-stretch gap-6 overflow-hidden p-8 md:flex-row md:p-10">
                <div className="flex min-h-0 flex-1 flex-col justify-between gap-6">
                  <div>
                    <span className="mb-3 block text-[10px] font-medium uppercase tracking-[0.25em] text-purple-300/70">
                      04 — Automation
                    </span>
                    <h3 className="mb-3 text-3xl font-medium tracking-tight">
                      Intelligent Automation
                    </h3>
                    <p className="max-w-[48ch] text-pretty text-base leading-relaxed text-zinc-400">
                      Eliminating operational friction through custom middleware and autonomous
                      service orchestration.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Zapier", "n8n", "Webhooks", "Cron", "LLM Tools"].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-widest text-zinc-400"
                      >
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
          <div className="reveal mb-12 max-w-3xl md:mb-16">
            <h2 className="iridescent-text mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Our Products
            </h2>
            <p className="text-pretty text-lg text-zinc-400 md:text-xl">
              Built in-house. Designed to scale.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
            {[
              {
                name: "Nexus",
                desc: "The unified infrastructure layer for modern engineering teams. One platform to manage deployments, monitor performance, and scale without limits.",
                visual: NexusProductVisual,
              },
              {
                name: "Prism",
                desc: "Turn your raw business data into decisions. Prism connects every tool in your stack and surfaces what actually matters, in real time.",
                visual: PrismProductVisual,
              },
              {
                name: "Orion",
                desc: "Enterprise-grade AI that understands your entire codebase. Onboards new engineers in hours, not weeks.",
                visual: OrionProductVisual,
              },
              {
                name: "Vertex",
                desc: "The agentic hiring platform that finds, screens, and ranks candidates automatically, so your team only meets people worth meeting.",
                visual: VertexProductVisual,
              },
            ].map((p, i) => {
              const Visual = p.visual;
              return (
                <article
                  key={p.name}
                  className="bento-card reveal group flex flex-col p-8 md:p-10"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="mb-5 w-full">
                    <Visual />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold tracking-tight text-zinc-50 md:text-3xl">
                    {p.name}
                  </h3>
                  <p className="text-pretty text-base leading-relaxed text-zinc-400">{p.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="relative z-10 px-6 py-32 md:py-40">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-12 text-center md:mb-16">
            <h2 className="iridescent-text mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              The Team
            </h2>
            <p className="text-pretty text-lg text-zinc-400 md:text-xl">
              The people building Vynora Labs.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-6 md:gap-10 lg:gap-14">
            {[
              {
                key: "ceo",
                name: "Adrian",
                title: "Chief Executive Officer",
                photo: ceoPhoto,
                alt: "Adrian, Chief Executive Officer",
              },
              {
                key: "cto",
                name: "Mustafa",
                title: "Chief Technology Officer",
                photo: null,
                alt: "Mustafa, Chief Technology Officer",
              },
              {
                key: "cfo",
                name: "Sarah Mitchell",
                title: "Chief Financial Officer",
                photo: cfoPhoto,
                alt: "Sarah Mitchell, Chief Financial Officer",
              },
            ].map((m, i) => (
              <article
                key={m.key}
                className="reveal group relative flex flex-col items-center text-center"
                style={{ animationDelay: `${i * 90}ms` }}
              >
                <div className="relative mb-6 w-full max-w-[min(100%,240px)] sm:max-w-[min(100%,200px)] md:max-w-[220px] lg:max-w-[240px]">
                  <div
                    className="aspect-[3/4] w-full overflow-hidden rounded-[1.75rem] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.07] transition-[transform,box-shadow,ring-color] duration-500 ease-out will-change-transform md:rounded-[2rem] group-hover:-translate-y-1 group-hover:shadow-[0_28px_56px_-18px_rgba(168,85,247,0.22)] group-hover:ring-purple-400/25"
                  >
                    {m.photo ? (
                      <img
                        src={m.photo}
                        alt={m.alt}
                        width={480}
                        height={640}
                        loading="lazy"
                        className="h-full w-full object-cover object-[center_18%] scale-[1.02] transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-zinc-800/90 via-zinc-950 to-black"
                        role="img"
                        aria-label={m.alt}
                      >
                        <div className="pointer-events-none absolute -left-1/3 top-1/4 h-[70%] w-[90%] rounded-full bg-purple-500/25 blur-[48px]" />
                        <div className="pointer-events-none absolute -right-1/4 bottom-0 h-1/2 w-3/4 rounded-full bg-violet-600/15 blur-[40px]" />
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.06),transparent_55%)]" />
                        <span className="relative text-5xl font-light tracking-tight text-white/[0.12] md:text-6xl">
                          M
                        </span>
                      </div>
                    )}
                  </div>
                  <div
                    className="pointer-events-none absolute -inset-px -z-10 rounded-[1.85rem] bg-gradient-to-b from-purple-500/12 via-transparent to-transparent opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100 md:rounded-[2.05rem]"
                    aria-hidden
                  />
                </div>
                <h3 className="mb-1 text-xl font-semibold tracking-tight text-zinc-50 md:text-2xl">{m.name}</h3>
                <p className="max-w-[18ch] text-pretty text-xs font-medium uppercase leading-relaxed tracking-[0.2em] text-zinc-500 md:text-[11px]">
                  {m.title}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Space */}
      <section id="our-space" className="relative z-10 px-6 py-32 md:py-40">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mb-12 text-center md:mb-16">
            <span className="mb-4 block text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500">
              Workspace
            </span>
            <h2 className="iridescent-text mb-4 text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Our Space
            </h2>
            <p className="text-pretty text-lg text-zinc-400 md:text-xl">
              Where we design, build, and ship.
            </p>
          </div>
          <div className="reveal" style={{ animationDelay: "100ms" }}>
            <OurSpaceCarousel
              images={[
                { src: office1, alt: "Vynora Labs office space, view one" },
                { src: office2, alt: "Vynora Labs office space, view two" },
                { src: office3, alt: "Vynora Labs office space, view three" },
              ]}
            />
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
              <p className="iridescent-text mb-2 text-5xl font-semibold tracking-tighter md:text-6xl">
                {s.n}
              </p>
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

          <form className="space-y-8" onSubmit={handleContactSubmit}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block px-1 text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500"
                >
                  Identity
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Full Name"
                  className="w-full border-b border-zinc-800 bg-transparent py-3 text-sm transition-colors focus:border-zinc-100 focus:outline-none"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block px-1 text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500"
                >
                  Contact
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Email Address"
                  className="w-full border-b border-zinc-800 bg-transparent py-3 text-sm transition-colors focus:border-zinc-100 focus:outline-none"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block px-1 text-[10px] font-medium uppercase tracking-[0.25em] text-zinc-500"
              >
                The Brief
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                placeholder="How can we help?"
                rows={3}
                className="w-full resize-none border-b border-zinc-800 bg-transparent py-3 text-sm transition-colors focus:border-zinc-100 focus:outline-none"
              />
            </div>
            {contactFeedback === "success" && (
              <p className="text-center text-sm text-emerald-400">Message sent successfully</p>
            )}
            {contactFeedback === "error" && (
              <p className="text-center text-sm text-red-400">
                Something went wrong, please try again.
              </p>
            )}
            <div className="flex justify-center pt-6">
              <button
                type="submit"
                disabled={contactSubmitting}
                className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-8 pr-2 text-sm font-medium text-zinc-950 shadow-[0_10px_40px_-10px_rgba(168,85,247,0.6)] transition-all hover:scale-[1.02] disabled:pointer-events-none disabled:opacity-60"
              >
                {contactSubmitting ? "Sending…" : "Send Inquiry"}
                <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-purple-400 to-purple-600 transition-transform group-hover:rotate-45">
                  <svg
                    className="size-4 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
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
            {[
              { label: "Twitter", href: "#" },
              { label: "LinkedIn", href: "https://www.linkedin.com/company/vynoralabs" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-[10px] uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-zinc-100"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
