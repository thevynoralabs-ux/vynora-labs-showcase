// Minimal CSS-only illustrations for the Products section cards.

export function NexusProductVisual() {
  const stages = ["Build", "Test", "Stage", "Prod"];
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-black p-3">
      <div className="mb-2 flex items-center justify-between border-b border-white/5 pb-2">
        <span className="text-[9px] font-medium uppercase tracking-wider text-zinc-500">
          Deployments
        </span>
        <div className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <span className="text-[9px] text-emerald-400/90">Healthy</span>
        </div>
      </div>
      <div className="mb-3 flex items-center justify-center gap-0">
        {stages.map((label, i) => (
          <div key={label} className="flex items-center">
            {i > 0 && (
              <div
                className="mx-0.5 h-px w-4 bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent sm:w-6"
                aria-hidden
              />
            )}
            <div className="flex flex-col items-center gap-1">
              <div
                className={`grid size-7 place-items-center rounded-lg border text-[8px] font-semibold ${
                  i === stages.length - 1
                    ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                    : "border-white/10 bg-white/[0.04] text-zinc-400"
                }`}
              >
                ✓
              </div>
              <span className="text-[6px] uppercase tracking-tighter text-zinc-600">{label}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {["api", "web", "worker"].map((id) => (
          <div key={id} className="rounded border border-white/5 bg-black/40 px-1.5 py-1.5">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[6px] uppercase text-zinc-600">{id}</span>
              <span className="size-1 rounded-full bg-emerald-400" />
            </div>
            <div className="h-1 w-full rounded-full bg-zinc-800">
              <div className="h-full w-4/5 rounded-full bg-emerald-500/50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PrismProductVisual() {
  const bars = [40, 65, 45, 85, 55, 72, 48];
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-black p-3">
      <div className="mb-2 flex items-center justify-between border-b border-white/5 pb-2">
        <span className="text-[9px] font-medium uppercase tracking-wider text-zinc-500">
          Analytics
        </span>
        <span className="text-[8px] text-purple-300/80">Live</span>
      </div>
      <div className="flex h-[calc(100%-2.25rem)] flex-col justify-end">
        <div className="flex h-20 items-end justify-between gap-1 px-0.5">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-purple-950/80 via-purple-500/50 to-purple-300/70"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="mt-1 flex justify-between border-t border-white/5 pt-1">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <span key={d} className="text-[6px] text-zinc-600">
              {d}
            </span>
          ))}
        </div>
      </div>
      <svg
        className="pointer-events-none absolute bottom-7 left-2 right-2 top-10 opacity-35"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="prism-line" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(168,85,247,0)" />
            <stop offset="50%" stopColor="rgba(216,180,254,0.9)" />
            <stop offset="100%" stopColor="rgba(168,85,247,0.2)" />
          </linearGradient>
        </defs>
        <path
          d="M0,85 Q25,40 50,55 T100,25"
          fill="none"
          stroke="url(#prism-line)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

export function OrionProductVisual() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-zinc-950 to-black p-2.5 font-mono text-[8px] leading-snug">
      <div className="mb-1.5 flex gap-2 border-b border-white/5 pb-1.5">
        <span className="text-zinc-600">orion.ts</span>
        <span className="text-purple-400/60">● AI</span>
      </div>
      <div className="relative min-h-[4.5rem] pr-[46%]">
        <div className="space-y-1 text-zinc-500">
          <div>
            <span className="text-purple-300">async</span>{" "}
            <span className="text-sky-300">function</span>{" "}
            <span className="text-amber-200">explain</span>(repo: string) {"{"}
          </div>
          <div className="pl-2 text-zinc-600">
            <span className="text-purple-300">const</span> ctx = await loadContext(repo);
          </div>
          <div className="pl-2 text-zinc-600">
            <span className="text-purple-300">return</span> ctx.
            <span className="text-emerald-300">summarize</span>();
          </div>
          <div>{"}"}</div>
        </div>
        <div className="absolute right-0 top-0 z-10 w-[44%] max-w-[132px] rounded-lg border border-purple-500/30 bg-zinc-950/95 p-2 shadow-[0_0_24px_-4px_rgba(168,85,247,0.5)] ring-1 ring-purple-400/20 backdrop-blur-sm">
          <div className="mb-1 text-[6px] font-semibold uppercase tracking-wider text-purple-300/90">
            Suggestion
          </div>
          <div className="space-y-1 text-[7px] leading-tight text-zinc-400">
            <div className="rounded bg-purple-500/10 px-1 py-0.5 text-purple-200/90">
              Add error boundary for partial context loads.
            </div>
            <div className="text-zinc-600">Tab to accept · Esc to dismiss</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function VertexProductVisual() {
  const cols = [
    { title: "Screen", cards: 2 },
    { title: "Interview", cards: 2 },
    { title: "Offer", cards: 1 },
  ];
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-black p-2.5">
      <div className="mb-2 text-[8px] font-medium uppercase tracking-wider text-zinc-500">
        Pipeline
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {cols.map((col) => (
          <div
            key={col.title}
            className="flex min-h-0 flex-col rounded-lg border border-white/5 bg-black/30 p-1"
          >
            <div className="mb-1 border-b border-white/5 pb-1 text-[6px] font-medium uppercase tracking-tight text-zinc-500">
              {col.title}
            </div>
            <div className="flex flex-1 flex-col gap-1">
              {Array.from({ length: col.cards }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1 rounded border border-white/5 bg-white/[0.03] px-1 py-1"
                >
                  <div className="size-4 shrink-0 rounded-full bg-gradient-to-br from-purple-400/80 to-purple-900/60" />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="h-1 w-full max-w-[90%] rounded-full bg-white/20" />
                    <div className="h-0.5 w-2/3 rounded-full bg-white/10" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
