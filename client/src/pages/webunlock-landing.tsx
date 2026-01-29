import { ArrowRight, Bot, CheckCircle2, Globe2, LockKeyhole, ShieldCheck, Zap } from "lucide-react";

function IconCircle({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: "emerald" | "indigo" | "amber";
}) {
  const toneClasses =
    tone === "emerald"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
      : tone === "indigo"
        ? "bg-indigo-50 text-indigo-700 ring-indigo-100"
        : "bg-amber-50 text-amber-700 ring-amber-100";

  return (
    <div
      className={
        "inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 " +
        toneClasses
      }
    >
      {children}
    </div>
  );
}

function LogoMark() {
  return (
    <div className="inline-flex items-center gap-2">
      <div className="relative grid h-10 w-10 place-items-center rounded-2xl bg-white/70 ring-1 ring-white/60 shadow-[0_10px_40px_rgba(16,185,129,0.15)]">
        <div className="absolute inset-0 rounded-2xl [background:linear-gradient(135deg,rgba(16,185,129,0.20),rgba(99,102,241,0.14),rgba(252,211,77,0.14))]" />
        <div className="relative grid h-7 w-7 place-items-center rounded-xl bg-white/80 ring-1 ring-white/70">
          <LockKeyhole className="h-4.5 w-4.5" color="#059669" strokeWidth={2} />
        </div>
      </div>
      <span className="text-display text-[1.05rem] font-semibold tracking-[-0.02em] text-slate-900">
        WebUnlock
      </span>
    </div>
  );
}

function TopNav() {
  return (
    <header className="sticky top-0 z-50">
      <div className="glass border-b border-white/50 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="container-shell flex h-20 items-center justify-between">
          <a href="#top" className="focus-ring rounded-xl" data-testid="link-home">
            <LogoMark />
          </a>

          <nav className="hidden items-center gap-6 text-[0.9375rem] font-medium text-slate-600 md:flex">
            <a
              className="rounded-lg px-2 py-1 transition-colors hover:text-emerald-600 focus-ring"
              href="#features"
              data-testid="link-features"
            >
              Features
            </a>
            <a
              className="rounded-lg px-2 py-1 transition-colors hover:text-emerald-600 focus-ring"
              href="#how"
              data-testid="link-how"
            >
              How it works
            </a>
            <a
              className="rounded-lg px-2 py-1 transition-colors hover:text-emerald-600 focus-ring"
              href="#security"
              data-testid="link-security"
            >
              Security
            </a>
            <a
              className="rounded-lg px-2 py-1 transition-colors hover:text-emerald-600 focus-ring"
              href="#faq"
              data-testid="link-faq"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#cta"
              className="btn-secondary focus-ring hidden md:inline-flex"
              data-testid="button-nav-see-demo"
            >
              See a demo
            </a>
            <a
              href="#cta"
              className="btn-primary focus-ring inline-flex items-center gap-2"
              data-testid="button-nav-start"
            >
              Start free
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function HeroMock() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[32px] bg-white/30 blur-2xl" />

      <div className="card-glass noise relative overflow-hidden p-6 md:p-8">
        <div className="flex items-center justify-between">
          <div className="pill inline-flex items-center gap-2 px-3 py-2">
            <Bot className="h-4 w-4 text-emerald-600" />
            <span className="text-[0.875rem] font-medium text-slate-700" data-testid="text-hero-pill">
              AI assistant
            </span>
          </div>
          <div className="text-[0.75rem] font-medium text-slate-500" data-testid="text-hero-latency">
            avg. 2.3s per page
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          <div className="rounded-2xl border border-white/60 bg-white/70 p-4">
            <div className="flex items-start gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 ring-1 ring-emerald-100">
                <Globe2 className="h-5 w-5 text-emerald-700" />
              </div>
              <div className="min-w-0">
                <div className="text-[0.9rem] font-semibold text-slate-900" data-testid="text-hero-step1-title">
                  Target
                </div>
                <div className="mt-1 text-[0.9rem] leading-relaxed text-slate-600" data-testid="text-hero-step1-body">
                  "Collect product name, price, and stock from {"\""}mercado.example{"\""}."
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/60 bg-white/70 p-4">
            <div className="flex items-start gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100">
                <Zap className="h-5 w-5 text-indigo-700" />
              </div>
              <div className="min-w-0">
                <div className="text-[0.9rem] font-semibold text-slate-900" data-testid="text-hero-step2-title">
                  Extraction
                </div>
                <div className="mt-1 text-[0.9rem] leading-relaxed text-slate-600" data-testid="text-hero-step2-body">
                  The assistant learns the page structure and returns clean JSON.
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/60 bg-white/70 p-4">
            <div className="flex items-start gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-amber-50 ring-1 ring-amber-100">
                <ShieldCheck className="h-5 w-5 text-amber-700" />
              </div>
              <div className="min-w-0">
                <div className="text-[0.9rem] font-semibold text-slate-900" data-testid="text-hero-step3-title">
                  Governance
                </div>
                <div className="mt-1 text-[0.9rem] leading-relaxed text-slate-600" data-testid="text-hero-step3-body">
                  Built-in guardrails, rate limiting, and audit logs.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/60 bg-slate-900/[0.03] p-4">
          <div className="flex items-center justify-between">
            <div className="text-[0.8rem] font-semibold text-slate-700" data-testid="text-hero-output-title">
              Output preview
            </div>
            <span className="text-[0.75rem] font-medium text-emerald-700" data-testid="status-hero-ok">
              validated
            </span>
          </div>
          <pre className="mt-3 overflow-auto rounded-xl bg-slate-950 text-slate-100 p-4 text-[0.78rem] leading-relaxed" data-testid="code-hero-json">
{`{
  "items": [
    { "name": "Cafeteira", "price": 249.90, "stock": true },
    { "name": "Filtro", "price": 19.90, "stock": false }
  ],
  "source": "mercado.example",
  "extracted_at": "2026-01-29T12:41:09Z"
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default function WebUnlockLanding() {
  return (
    <main id="top" className="min-h-screen" data-testid="page-webunlock">
      <TopNav />

      <section className="relative overflow-hidden" aria-label="Hero">
        <div className="absolute inset-0 -z-20 [background:var(--grad-hero)]" />
        <div className="absolute inset-0 -z-10 noise" />

        <div className="container-shell">
          <div className="grid-12 min-h-[90vh] items-center py-20">
            <div className="col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-[0.875rem] font-medium text-slate-700 backdrop-blur" data-testid="badge-hero">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                Brazilian AI-powered web scraping assistant
              </div>

              <h1 className="text-display mt-6 text-[2.6rem] leading-[1.05] tracking-[-0.02em] text-slate-900 md:text-[4.5rem]" data-testid="text-hero-title">
                Turn messy websites into clean, usable datain minutes.
              </h1>

              <p className="mt-6 max-w-[62ch] text-[1.15rem] leading-relaxed text-slate-600 md:text-[1.25rem]" data-testid="text-hero-subtitle">
                WebUnlock is a warm, trustworthy AI assistant for web scraping. Describe what you need, and get structured outputs with guardrailsbuilt for developers, analysts, and teams.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#cta"
                  className="btn-primary focus-ring inline-flex items-center justify-center gap-2"
                  data-testid="button-hero-start"
                >
                  Start free
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#features"
                  className="btn-secondary focus-ring inline-flex items-center justify-center"
                  data-testid="button-hero-explore"
                >
                  Explore features
                </a>
              </div>

              <div className="mt-10 grid gap-3 text-[0.95rem] text-slate-600">
                {[
                  "Works with any site structure (lists, detail pages, pagination)",
                  "Clean JSON/CSV-ready data outputs", 
                  "Controls for rate limits, retries, and compliance"
                ].map((t, idx) => (
                  <div key={t} className="flex items-start gap-3" data-testid={`row-hero-bullet-${idx}`}>
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3" aria-label="Social proof">
                {[
                  "Used by data teams",
                  "Built for Brazil",
                  "Developer-friendly",
                ].map((t, idx) => (
                  <div
                    key={t}
                    className="pill px-4 py-2 text-[0.875rem] font-medium text-slate-700"
                    data-testid={`pill-proof-${idx}`}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-5 mt-12 lg:mt-0">
              <div className="floaty">
                <HeroMock />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-[hsl(var(--background))] py-24" aria-label="Features">
        <div className="container-shell">
          <div className="grid gap-6 md:grid-cols-2 md:items-end">
            <div>
              <h2 className="text-display text-[2rem] leading-tight text-slate-900 md:text-[3rem]" data-testid="text-features-title">
                Everything you need to scrape responsibly
              </h2>
              <p className="mt-4 max-w-[70ch] text-[1.05rem] leading-relaxed text-slate-600" data-testid="text-features-subtitle">
                A premium workflow that feels like a fintech product: clean UX, clear controls, and outputs you can trust.
              </p>
            </div>
            <div className="flex items-center justify-start md:justify-end">
              <a href="#cta" className="btn-primary focus-ring inline-flex items-center gap-2" data-testid="button-features-cta">
                Get early access
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="card-glass p-8" data-testid="card-feature-0">
              <IconCircle tone="emerald">
                <Bot className="h-6 w-6" strokeWidth={2} />
              </IconCircle>
              <h3 className="mt-5 text-[1.25rem] font-semibold text-slate-900" data-testid="text-feature-title-0">
                Prompt-to-scrape
              </h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-slate-600" data-testid="text-feature-body-0">
                Tell WebUnlock what data you need. It learns page patterns and returns structured results.
              </p>
            </div>

            <div className="card-glass p-8" data-testid="card-feature-1">
              <IconCircle tone="indigo">
                <Zap className="h-6 w-6" strokeWidth={2} />
              </IconCircle>
              <h3 className="mt-5 text-[1.25rem] font-semibold text-slate-900" data-testid="text-feature-title-1">
                Fast iteration
              </h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-slate-600" data-testid="text-feature-body-1">
                Retry, refine selectors, and validate outputs with a workflow built for speed.
              </p>
            </div>

            <div className="card-glass p-8" data-testid="card-feature-2">
              <IconCircle tone="amber">
                <ShieldCheck className="h-6 w-6" strokeWidth={2} />
              </IconCircle>
              <h3 className="mt-5 text-[1.25rem] font-semibold text-slate-900" data-testid="text-feature-title-2">
                Guardrails built-in
              </h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-slate-600" data-testid="text-feature-body-2">
                Rate limits, retries, and audit-friendly logs help you stay reliable and compliant.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="relative py-24" aria-label="How it works">
        <div className="absolute inset-0 -z-10 [background:radial-gradient(800px_400px_at_20%_10%,rgba(16,185,129,0.12),transparent_70%),radial-gradient(900px_480px_at_85%_30%,rgba(99,102,241,0.12),transparent_65%)]" />
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-display text-[2rem] leading-tight text-slate-900 md:text-[3rem]" data-testid="text-how-title">
                From request to datasetwithout the glue code
              </h2>
              <p className="mt-4 max-w-[70ch] text-[1.05rem] leading-relaxed text-slate-600" data-testid="text-how-subtitle">
                A guided flow that keeps you in control. Great for one-off research or ongoing monitors.
              </p>

              <div className="mt-8 grid gap-4">
                {[
                  {
                    title: "Describe your target",
                    body: "Paste a URL, mention fields, and define pagination or filters.",
                  },
                  {
                    title: "Review extraction",
                    body: "See a preview, tweak rules, and verify data types.",
                  },
                  {
                    title: "Export and automate",
                    body: "Download structured output and reuse recipes across sites.",
                  },
                ].map((s, idx) => (
                  <div
                    key={s.title}
                    className="card-glass p-6"
                    data-testid={`card-how-${idx}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/70 ring-1 ring-white/60">
                        <span className="text-display text-[0.95rem] font-semibold text-slate-900" data-testid={`text-how-step-${idx}`}>
                          {idx + 1}
                        </span>
                      </div>
                      <div>
                        <div className="text-[1.05rem] font-semibold text-slate-900" data-testid={`text-how-card-title-${idx}`}>
                          {s.title}
                        </div>
                        <div className="mt-1 text-[0.98rem] leading-relaxed text-slate-600" data-testid={`text-how-card-body-${idx}`}>
                          {s.body}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="card-glass noise relative overflow-hidden p-8" data-testid="panel-how-right">
                <div className="flex items-center justify-between">
                  <div className="text-[0.9rem] font-semibold text-slate-900" data-testid="text-how-panel-title">
                    Recipe preview
                  </div>
                  <div className="pill px-3 py-1.5 text-[0.8rem] font-medium text-slate-700" data-testid="badge-how-ready">
                    ready to run
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-white/60 bg-white/70 p-4">
                  <div className="text-[0.78rem] font-semibold text-slate-600" data-testid="text-how-field-title">
                    Fields
                  </div>
                  <div className="mt-3 grid gap-2">
                    {[
                      { k: "title", t: "string" },
                      { k: "price", t: "number" },
                      { k: "in_stock", t: "boolean" },
                      { k: "url", t: "url" },
                    ].map((f) => (
                      <div
                        key={f.k}
                        className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2 text-[0.9rem]"
                        data-testid={`row-how-field-${f.k}`}
                      >
                        <span className="font-medium text-slate-800">{f.k}</span>
                        <span className="font-mono text-[0.82rem] text-slate-600">{f.t}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-white/60 bg-white/70 p-4">
                  <div className="text-[0.78rem] font-semibold text-slate-600" data-testid="text-how-controls-title">
                    Controls
                  </div>
                  <div className="mt-3 grid gap-2 text-[0.9rem] text-slate-700">
                    {["rate_limit: 2 rps", "retry: 2", "respect_robots: true"].map((t, idx) => (
                      <div key={t} className="flex items-center gap-2" data-testid={`row-how-control-${idx}`}>
                        <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
                        {t}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#cta"
                    className="btn-primary focus-ring inline-flex flex-1 items-center justify-center gap-2"
                    data-testid="button-how-run"
                  >
                    Run this recipe
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#cta"
                    className="btn-secondary focus-ring inline-flex flex-1 items-center justify-center"
                    data-testid="button-how-export"
                  >
                    Export JSON
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="security" className="relative py-28 text-white" aria-label="Security">
        <div className="absolute inset-0 -z-20 [background:var(--grad-dark)]" />
        <div className="absolute inset-0 -z-10 [background:radial-gradient(700px_420px_at_20%_20%,rgba(16,185,129,0.18),transparent_70%),radial-gradient(760px_520px_at_90%_10%,rgba(99,102,241,0.16),transparent_70%)]" />
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-display text-[2rem] leading-tight md:text-[3rem]" data-testid="text-security-title">
                Trust is a feature
              </h2>
              <p className="mt-4 max-w-[70ch] text-[1.05rem] leading-relaxed text-white/75" data-testid="text-security-subtitle">
                WebUnlock is designed to help teams scrape responsiblywith controls, transparency, and predictable behavior.
              </p>

              <div className="mt-8 grid gap-4">
                {[
                  {
                    title: "Compliance-minded controls",
                    body: "Tune rate limits, retries, and rules that respect target sites.",
                    icon: <ShieldCheck className="h-6 w-6" />,
                  },
                  {
                    title: "Audit-friendly outputs",
                    body: "Keep a clear record of runs, sources, and transformations.",
                    icon: <LockKeyhole className="h-6 w-6" />,
                  },
                ].map((x, idx) => (
                  <div className="glass rounded-[20px] p-7" key={x.title} data-testid={`card-security-${idx}`}>
                    <div className="flex items-start gap-4">
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15 text-emerald-300">
                        {x.icon}
                      </div>
                      <div>
                        <div className="text-[1.15rem] font-semibold" data-testid={`text-security-card-title-${idx}`}>
                          {x.title}
                        </div>
                        <div className="mt-1 text-[0.98rem] leading-relaxed text-white/75" data-testid={`text-security-card-body-${idx}`}>
                          {x.body}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="glass rounded-[28px] p-8" data-testid="panel-security-right">
                <div className="text-[0.85rem] font-semibold text-white/70" data-testid="text-security-panel-kicker">
                  Included by default
                </div>
                <div className="mt-2 text-display text-[1.6rem] font-semibold" data-testid="text-security-panel-title">
                  Safe defaults + powerful overrides
                </div>
                <div className="mt-6 grid gap-3 text-[0.98rem] text-white/80">
                  {[
                    "Respect robots.txt (optional)",
                    "Per-domain rate limiting",
                    "Retries and backoff",
                    "Schema validation",
                    "Export-ready datasets",
                  ].map((t, idx) => (
                    <div key={t} className="flex items-start gap-3" data-testid={`row-security-bullet-${idx}`}>
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-300" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-[0.9rem] font-semibold" data-testid="text-security-stat-title">
                      Reliability
                    </div>
                    <div className="text-[0.9rem] font-semibold text-emerald-300" data-testid="text-security-stat-value">
                      99.9%
                    </div>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10" role="img" aria-label="Reliability bar" data-testid="bar-reliability">
                    <div className="h-full w-[86%] rounded-full bg-emerald-400" />
                  </div>
                  <div className="mt-2 text-[0.85rem] text-white/65" data-testid="text-security-stat-note">
                    Mock metric for the prototype UI.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cta" className="relative py-28" aria-label="Call to action">
        <div className="absolute inset-0 -z-20 [background:radial-gradient(900px_520px_at_30%_20%,rgba(16,185,129,0.12),transparent_70%),radial-gradient(900px_520px_at_80%_30%,rgba(99,102,241,0.10),transparent_70%)]" />
        <div className="container-shell">
          <div className="card-glass noise relative overflow-hidden p-10 text-center md:p-14" data-testid="card-cta">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-[0.875rem] font-medium text-slate-700" data-testid="badge-cta">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              Early access is open
            </div>

            <h2 className="text-display mt-6 text-[2rem] leading-tight text-slate-900 md:text-[3rem]" data-testid="text-cta-title">
              Build your first scraping recipe today
            </h2>
            <p className="mx-auto mt-4 max-w-[70ch] text-[1.05rem] leading-relaxed text-slate-600" data-testid="text-cta-subtitle">
              Join WebUnlock to turn web pages into structured data with premium UX, safe defaults, and a workflow your team will actually enjoy.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href="#top"
                className="btn-primary focus-ring inline-flex items-center justify-center gap-2"
                data-testid="button-cta-start"
              >
                Start free
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#features"
                className="btn-secondary focus-ring inline-flex items-center justify-center"
                data-testid="button-cta-talk"
              >
                Talk to sales
              </a>
            </div>

            <div className="mt-10 grid gap-4 text-left md:grid-cols-3">
              {[
                {
                  title: "No setup required",
                  body: "Prototype-only UI. In a real app this would connect to your workspace.",
                },
                {
                  title: "Export-ready",
                  body: "Designed for clean JSON and CSV workflows.",
                },
                {
                  title: "Made for teams",
                  body: "Share recipes, reuse patterns, and stay consistent.",
                },
              ].map((x, idx) => (
                <div
                  key={x.title}
                  className="rounded-2xl border border-white/60 bg-white/70 p-6"
                  data-testid={`card-cta-mini-${idx}`}
                >
                  <div className="text-[1.05rem] font-semibold text-slate-900" data-testid={`text-cta-mini-title-${idx}`}>
                    {x.title}
                  </div>
                  <div className="mt-2 text-[0.98rem] leading-relaxed text-slate-600" data-testid={`text-cta-mini-body-${idx}`}>
                    {x.body}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[hsl(var(--background))] py-24" aria-label="FAQ">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-display text-[2rem] leading-tight text-slate-900 md:text-[3rem]" data-testid="text-faq-title">
                Frequently asked questions
              </h2>
              <p className="mt-4 max-w-[70ch] text-[1.05rem] leading-relaxed text-slate-600" data-testid="text-faq-subtitle">
                This is a landing page prototype. The answers below describe the intended product behavior.
              </p>
            </div>

            <div className="grid gap-4">
              {[
                {
                  q: "Is WebUnlock a browser extension or an API?",
                  a: "The vision is both: a guided UI for building recipes plus an API for automation. This mockup focuses on the experience.",
                },
                {
                  q: "Can it handle dynamic websites?",
                  a: "Yesthe goal is to support modern sites with pagination, filtering, and changing layouts.",
                },
                {
                  q: "Does it respect robots.txt and site rules?",
                  a: "WebUnlock is designed for responsible scraping with configurable controls and clear visibility.",
                },
              ].map((f, idx) => (
                <details
                  key={f.q}
                  className="card-glass p-6"
                  data-testid={`accordion-faq-${idx}`}
                >
                  <summary className="cursor-pointer list-none text-[1.05rem] font-semibold text-slate-900 focus-ring rounded-xl px-2 py-1" data-testid={`button-faq-${idx}`}>
                    {f.q}
                  </summary>
                  <p className="mt-3 px-2 text-[0.98rem] leading-relaxed text-slate-600" data-testid={`text-faq-answer-${idx}`}>
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[hsl(var(--border))] bg-white/60 py-14" aria-label="Footer">
        <div className="container-shell">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <LogoMark />
              <p className="mt-4 max-w-[42ch] text-[0.95rem] leading-relaxed text-slate-600" data-testid="text-footer-about">
                A Brazilian AI-powered web scraping assistantpremium UX, clear controls, and outputs you can trust.
              </p>
            </div>

            <div>
              <div className="text-[0.85rem] font-semibold text-slate-900" data-testid="text-footer-col1-title">
                Product
              </div>
              <div className="mt-3 grid gap-2 text-[0.95rem] text-slate-600">
                <a className="hover:text-emerald-600 transition-colors" href="#features" data-testid="link-footer-features">
                  Features
                </a>
                <a className="hover:text-emerald-600 transition-colors" href="#security" data-testid="link-footer-security">
                  Security
                </a>
                <a className="hover:text-emerald-600 transition-colors" href="#cta" data-testid="link-footer-access">
                  Early access
                </a>
              </div>
            </div>

            <div>
              <div className="text-[0.85rem] font-semibold text-slate-900" data-testid="text-footer-col2-title">
                Company
              </div>
              <div className="mt-3 grid gap-2 text-[0.95rem] text-slate-600">
                <a className="hover:text-emerald-600 transition-colors" href="#faq" data-testid="link-footer-faq">
                  FAQ
                </a>
                <a className="hover:text-emerald-600 transition-colors" href="#cta" data-testid="link-footer-contact">
                  Contact
                </a>
              </div>
            </div>

            <div>
              <div className="text-[0.85rem] font-semibold text-slate-900" data-testid="text-footer-col3-title">
                Trusted by
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  "DataOps",
                  "Fintech",
                  "E-commerce",
                  "Research",
                  "Agencies",
                  "SaaS",
                ].map((t, idx) => (
                  <div
                    key={t}
                    className="grid h-10 place-items-center rounded-xl bg-white/70 text-[0.78rem] font-semibold text-slate-500 opacity-70"
                    data-testid={`logo-${idx}`}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/60 pt-8 text-[0.875rem] text-slate-500 md:flex-row">
            <div data-testid="text-footer-copyright">
                {new Date().getFullYear()} WebUnlock. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <a className="hover:text-emerald-600 transition-colors" href="#" data-testid="link-footer-privacy">
                Privacy
              </a>
              <a className="hover:text-emerald-600 transition-colors" href="#" data-testid="link-footer-terms">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
