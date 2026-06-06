// Animated visual elements for the Core Expertise bento grid.

export function WebCodeVisual() {
  const lines: Array<{ indent: number; tokens: Array<[string, string]> }> = [
    {
      indent: 0,
      tokens: [
        ["kw", "import"],
        ["p", " { "],
        ["ty", "NextResponse"],
        ["p", " } "],
        ["kw", "from"],
        ["st", '"next/server"'],
        ["p", ";"],
      ],
    },
    {
      indent: 0,
      tokens: [
        ["kw", "import"],
        ["p", " "],
        ["kw", "type"],
        ["p", " { "],
        ["ty", "NextRequest"],
        ["p", " } "],
        ["kw", "from"],
        ["st", '"next/server"'],
        ["p", ";"],
      ],
    },
    {
      indent: 0,
      tokens: [
        ["kw", "export"],
        ["p", " "],
        ["kw", "async"],
        ["p", " "],
        ["kw", "function"],
        ["p", " "],
        ["fn", "GET"],
        ["p", "("],
        ["a", "request"],
        ["p", ": "],
        ["ty", "NextRequest"],
        ["p", ") {"],
      ],
    },
    {
      indent: 1,
      tokens: [
        ["kw", "const"],
        ["p", " { "],
        ["a", "searchParams"],
        ["p", " } = "],
        ["a", "request"],
        ["p", "."],
        ["fn", "nextUrl"],
        ["p", ";"],
      ],
    },
    {
      indent: 1,
      tokens: [
        ["kw", "const"],
        ["p", " "],
        ["a", "id"],
        ["p", " = "],
        ["a", "searchParams"],
        ["p", "."],
        ["fn", "get"],
        ["p", "("],
        ["st", '"id"'],
        ["p", ");"],
      ],
    },
    {
      indent: 1,
      tokens: [
        ["kw", "if"],
        ["p", " (!"],
        ["a", "id"],
        ["p", ") {"],
      ],
    },
    {
      indent: 2,
      tokens: [
        ["kw", "return"],
        ["p", " "],
        ["ty", "NextResponse"],
        ["p", "."],
        ["fn", "json"],
        ["p", "({ "],
        ["a", "error"],
        ["p", ": "],
        ["st", '"Missing id"'],
        ["p", " }, { "],
        ["a", "status"],
        ["p", ": "],
        ["n", "400"],
        ["p", " });"],
      ],
    },
  ];

  const colorFor = (t: string) =>
    t === "kw"
      ? "text-sky-300"
      : t === "ty"
        ? "text-cyan-300"
        : t === "fn"
          ? "text-amber-200"
          : t === "st"
            ? "text-emerald-300"
            : t === "n"
              ? "text-amber-300"
              : t === "a"
                ? "text-violet-200"
                : t === "k"
                  ? "text-purple-300"
                  : t === "v"
                    ? "text-emerald-300"
                    : "text-zinc-500";

  return (
    <div className="relative flex w-full shrink-0 flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-zinc-900 via-zinc-950 to-black font-mono text-[13px] leading-[1.55] shadow-[0_24px_48px_-32px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)] ring-1 ring-inset ring-white/[0.04] md:text-sm md:leading-relaxed">
      <div className="shrink-0 border-b border-white/[0.08] bg-black/20 px-4 pb-3 pt-4 md:px-5 md:pb-3.5 md:pt-4">
        <div className="mb-0 flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-rose-400/70" />
          <span className="size-2.5 rounded-full bg-amber-400/70" />
          <span className="size-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 text-[10px] uppercase tracking-[0.2em] text-zinc-600">
            route.ts
          </span>
        </div>
      </div>
      <div className="relative shrink-0 bg-black/35 px-4 py-3.5 md:px-5 md:py-4">
        <pre className="m-0 whitespace-pre font-mono text-[13px] leading-[1.55] md:text-sm md:leading-relaxed">
          {lines.map((ln, i) => (
            <div
              key={i}
              className="opacity-0 [animation:code-line_0.5s_ease-out_forwards]"
              style={{ animationDelay: `${280 + i * 90}ms` }}
            >
              <span className="mr-3 inline-block min-w-[1.75rem] text-right tabular-nums text-zinc-600">
                {i + 1}
              </span>
              <span>{"  ".repeat(ln.indent)}</span>
              {ln.tokens.map(([t, v], j) => (
                <span key={j} className={colorFor(t)}>
                  {v}
                </span>
              ))}
              {i === lines.length - 1 && (
                <span className="ml-0.5 inline-block h-[1.1em] w-1.5 translate-y-px bg-purple-300 [animation:cursor-blink_1s_steps(2)_infinite]" />
              )}
            </div>
          ))}
        </pre>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" />
      </div>
    </div>
  );
}

const webDevFeatures = [
  "Scalable architecture built for growth",
  "Clean, maintainable code — no shortcuts",
  "From MVP to enterprise-grade in one team",
] as const;

export function WebDevFeatureList() {
  return (
    <div className="relative mt-6 flex min-h-0 flex-1 flex-col">
      <div
        className="pointer-events-none absolute -top-2 left-1/2 h-6 w-32 -translate-x-1/2 rounded-full bg-purple-500/25 blur-2xl"
        aria-hidden
      />
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-zinc-950/75 shadow-[0_28px_56px_-36px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.07)] ring-1 ring-inset ring-white/[0.05] backdrop-blur-md">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_-10%,rgba(139,92,246,0.16),transparent_52%),radial-gradient(90%_60%_at_100%_100%,rgba(88,28,135,0.12),transparent_50%)]"
          aria-hidden
        />
        <ul className="relative z-10 flex min-h-0 flex-1 flex-col divide-y divide-white/[0.07]">
          {webDevFeatures.map((text, i) => (
            <li
              key={text}
              className="group/item relative flex min-h-0 flex-1 items-center gap-4 px-4 py-4 transition-[background-color,box-shadow] duration-300 hover:bg-white/[0.04] md:gap-5 md:px-6 md:py-5"
            >
              <div
                className="absolute bottom-5 left-0 top-5 w-px bg-gradient-to-b from-transparent via-purple-500/50 to-transparent opacity-0 transition-opacity duration-300 group-hover/item:opacity-100"
                aria-hidden
              />
              <span className="relative flex size-11 shrink-0 items-center justify-center md:size-12">
                <span
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/35 via-violet-600/20 to-indigo-950/50 opacity-90 shadow-[0_0_28px_-8px_rgba(168,85,247,0.65)] ring-1 ring-purple-300/30"
                  aria-hidden
                />
                <span className="relative text-[10px] font-bold tabular-nums tracking-widest text-purple-100/90">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="min-w-0 flex-1 text-pretty text-[0.9375rem] font-medium leading-relaxed tracking-[-0.01em] text-zinc-100 md:text-[1.0625rem]">
                {text}
              </span>
              <svg
                className="size-4 shrink-0 text-purple-400/50 opacity-0 transition-all duration-300 group-hover/item:translate-x-0.5 group-hover/item:text-purple-300/90 group-hover/item:opacity-100"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M5 12h14" />
                <path d="m13 7 6 5-6 5" />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function MobileVisual() {
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-zinc-950 to-black p-6">
      {/* phone */}
      <div className="relative h-[200px] w-[110px] rounded-[22px] border border-white/10 bg-zinc-950 p-2 shadow-[0_30px_60px_-20px_rgba(168,85,247,0.45)]">
        <div className="absolute left-1/2 top-1.5 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-zinc-800" />
        <div className="relative h-full w-full overflow-hidden rounded-[16px] bg-gradient-to-b from-purple-950/50 to-black p-2.5 pt-4">
          {/* status */}
          <div className="mb-2 flex items-center justify-between text-[7px] text-zinc-500">
            <span>9:41</span>
            <span>●●●</span>
          </div>
          {/* avatar header */}
          <div className="mb-2 flex items-center gap-1.5">
            <div className="size-4 rounded-full bg-gradient-to-br from-purple-300 to-purple-600 [animation:pulse-soft_2.4s_ease-in-out_infinite]" />
            <div className="flex-1 space-y-1">
              <div className="h-1 w-10 rounded-full bg-white/30" />
              <div className="h-1 w-6 rounded-full bg-white/10" />
            </div>
          </div>
          {/* cards sliding in */}
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="mb-1.5 flex translate-y-2 items-center gap-1.5 rounded-md border border-white/10 bg-white/5 p-1.5 opacity-0 [animation:slide-up_0.6s_cubic-bezier(0.16,1,0.3,1)_forwards]"
              style={{ animationDelay: `${400 + i * 280}ms` }}
            >
              <div className="size-3 rounded bg-purple-400/60" />
              <div className="flex-1 space-y-0.5">
                <div className="h-1 w-full rounded-full bg-white/25" />
                <div className="h-1 w-2/3 rounded-full bg-white/10" />
              </div>
            </div>
          ))}
          {/* dock */}
          <div className="absolute inset-x-2 bottom-1.5 flex justify-around rounded-md border border-white/10 bg-white/5 px-1.5 py-1 backdrop-blur">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-1.5 rounded-full bg-purple-300/70"
                style={{ animation: `pulse-soft 1.8s ${i * 0.3}s ease-in-out infinite` }}
              />
            ))}
          </div>
        </div>
      </div>
      {/* glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/20 blur-3xl" />
    </div>
  );
}

export function NeuralVisual() {
  // 3 input, 4 hidden, 2 output
  const cols: Array<{ x: number; ys: number[] }> = [
    { x: 18, ys: [22, 50, 78] },
    { x: 50, ys: [16, 40, 60, 84] },
    { x: 82, ys: [36, 64] },
  ];
  const edges: Array<[number, number, number, number, number]> = [];
  let k = 0;
  for (let c = 0; c < cols.length - 1; c++) {
    for (const y1 of cols[c].ys) {
      for (const y2 of cols[c + 1].ys) {
        edges.push([cols[c].x, y1, cols[c + 1].x, y2, k++]);
      }
    }
  }
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-zinc-950 to-black p-4">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full max-h-full"
      >
        <defs>
          <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(168,85,247,0.05)" />
            <stop offset="50%" stopColor="rgba(216,180,254,0.9)" />
            <stop offset="100%" stopColor="rgba(168,85,247,0.05)" />
          </linearGradient>
        </defs>
        {edges.map(([x1, y1, x2, y2, i]) => (
          <g key={i}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="rgba(168,85,247,0.18)"
              strokeWidth={0.25}
            />
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="url(#edge)"
              strokeWidth={0.45}
              strokeDasharray="4 60"
              style={{ animation: `dash-flow 3s ${(i % 8) * 0.25}s linear infinite` }}
            />
          </g>
        ))}
        {cols.flatMap((c, ci) =>
          c.ys.map((y, ni) => (
            <g key={`${ci}-${ni}`}>
              <circle cx={c.x} cy={y} r={2.6} fill="rgba(168,85,247,0.15)" />
              <circle
                cx={c.x}
                cy={y}
                r={1.6}
                fill="#e9d5ff"
                style={{
                  filter: "drop-shadow(0 0 3px rgba(216,180,254,0.9))",
                  animation: `pulse-soft 2.4s ${ci * 0.3 + ni * 0.15}s ease-in-out infinite`,
                }}
              />
            </g>
          )),
        )}
      </svg>
    </div>
  );
}

export function AutomationVisual() {
  // path: looping connection
  return (
    <div className="relative flex h-full min-h-[200px] w-full items-stretch overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-zinc-950 to-black p-2 md:min-h-[240px] md:p-3">
      <svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMid meet" className="h-full w-full">
        <defs>
          <linearGradient id="flowg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(216,180,254,0)" />
            <stop offset="50%" stopColor="rgba(216,180,254,1)" />
            <stop offset="100%" stopColor="rgba(216,180,254,0)" />
          </linearGradient>
        </defs>

        {/* nodes */}
        {[
          { x: 20, y: 30, label: "API" },
          { x: 80, y: 18, label: "Queue" },
          { x: 140, y: 50, label: "AI" },
          { x: 60, y: 75, label: "DB" },
          { x: 180, y: 82, label: "Hook" },
        ].map((n, i) => (
          <g key={i}>
            <rect
              x={n.x - 18}
              y={n.y - 8}
              width={36}
              height={16}
              rx={4}
              fill="rgba(168,85,247,0.1)"
              stroke="rgba(168,85,247,0.45)"
              strokeWidth={0.65}
            />
            <text
              x={n.x}
              y={n.y + 3.5}
              textAnchor="middle"
              fontSize="7.5"
              fill="#e9d5ff"
              fontFamily="ui-monospace, monospace"
            >
              {n.label}
            </text>
          </g>
        ))}

        {/* connecting paths */}
        {[
          "M20,30 C45,30 55,18 80,18",
          "M80,18 C110,18 115,50 140,50",
          "M20,30 C40,55 45,75 60,75",
          "M60,75 C100,75 120,60 140,50",
          "M140,50 C160,50 170,75 180,82",
        ].map((d, i) => (
          <g key={i}>
            <path d={d} stroke="rgba(168,85,247,0.28)" strokeWidth={0.85} fill="none" />
            <path
              d={d}
              stroke="url(#flowg)"
              strokeWidth={1.65}
              fill="none"
              strokeDasharray="4 90"
              style={{ animation: `dash-flow 2.8s ${i * 0.4}s linear infinite` }}
            />
          </g>
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(168,85,247,0.2),transparent_60%)]" />
    </div>
  );
}
